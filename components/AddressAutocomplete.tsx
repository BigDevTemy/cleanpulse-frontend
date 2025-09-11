'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faMapMarkerAlt,
  faSearch,
  faSpinner,
  faHistory,
  faTimes,
} from '@fortawesome/free-solid-svg-icons'

interface AddressSuggestion {
  id: string
  label: string
  fullAddress: string
  lat: number
  lng: number
  type: string
  source: string
  country?: string
  city?: string
  state?: string
}

interface AddressAutocompleteProps {
  value: string
  onChange: (value: string) => void
  onSelect: (address: AddressSuggestion) => void
  placeholder?: string
  className?: string
  required?: boolean
  disabled?: boolean
}

interface GeocodingResult {
  place_id?: string
  display_name: string
  lat: string
  lon: string
  type: string
  importance?: number
  address?: {
    country?: string
    city?: string
    state?: string
    suburb?: string
    road?: string
    house_number?: string
  }
}

// Cache for search results
const searchCache = new Map<
  string,
  { results: AddressSuggestion[]; timestamp: number }
>()
const CACHE_DURATION = 1000 * 60 * 30 // 30 minutes

// Recent addresses storage
const RECENT_ADDRESSES_KEY = 'cleanpulse_recent_addresses'
const MAX_RECENT_ADDRESSES = 10

export default function AddressAutocomplete({
  value,
  onChange,
  onSelect,
  placeholder = 'Enter address...',
  className = '',
  required = false,
  disabled = false,
}: AddressAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([])
  const [recentAddresses, setRecentAddresses] = useState<AddressSuggestion[]>(
    []
  )
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const [userLocation, setUserLocation] = useState<{
    lat: number
    lng: number
  } | null>(null)

  const inputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLDivElement>(null)
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Load recent addresses on mount
  useEffect(() => {
    const stored = localStorage.getItem(RECENT_ADDRESSES_KEY)
    if (stored) {
      try {
        setRecentAddresses(JSON.parse(stored))
      } catch (error) {
        console.error('Error loading recent addresses:', error)
      }
    }

    // Get user location for biasing
    getUserLocation()
  }, [])

  // Get user's current location
  const getUserLocation = useCallback(() => {
    if (!navigator.geolocation) return

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
      },
      (error) => {
        console.warn('Could not get user location:', error)
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 } // 5 minutes cache
    )
  }, [])

  // Geocoding services
  const geocodingServices = [
    {
      name: 'nominatim',
      search: async (
        query: string,
        location?: { lat: number; lng: number }
      ): Promise<AddressSuggestion[]> => {
        const params = new URLSearchParams({
          format: 'json',
          q: query,
          limit: '5',
          addressdetails: '1',
          extratags: '1',
          namedetails: '1',
        })

        if (location) {
          params.append('lat', location.lat.toString())
          params.append('lon', location.lng.toString())
        }

        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?${params}`
        )
        const results: GeocodingResult[] = await response.json()

        return results.map((result, index) => ({
          id: `nominatim-${result.place_id || index}`,
          label: result.display_name.split(',')[0] || result.display_name,
          fullAddress: result.display_name,
          lat: parseFloat(result.lat),
          lng: parseFloat(result.lon),
          type: result.type,
          source: 'OpenStreetMap',
          country: result.address?.country,
          city: result.address?.city || result.address?.suburb,
          state: result.address?.state,
        }))
      },
    },
    {
      name: 'photon',
      search: async (
        query: string,
        location?: { lat: number; lng: number }
      ): Promise<AddressSuggestion[]> => {
        const params = new URLSearchParams({
          q: query,
          limit: '5',
          lang: 'en',
        })

        if (location) {
          params.append('lat', location.lat.toString())
          params.append('lon', location.lng.toString())
        }

        const response = await fetch(`https://photon.komoot.io/api/?${params}`)
        const data = await response.json()

        return (data.features || []).map((feature: any, index: number) => ({
          id: `photon-${feature.properties.osm_id || index}`,
          label: feature.properties.name || feature.properties.street,
          fullAddress:
            feature.properties.name ||
            [
              feature.properties.housenumber,
              feature.properties.street,
              feature.properties.city,
              feature.properties.country,
            ]
              .filter(Boolean)
              .join(', '),
          lat: feature.geometry.coordinates[1],
          lng: feature.geometry.coordinates[0],
          type: feature.properties.osm_key,
          source: 'Komoot Photon',
          country: feature.properties.country,
          city: feature.properties.city,
          state: feature.properties.state,
        }))
      },
    },
  ]

  // Search addresses using multiple services
  const searchAddresses = useCallback(
    async (query: string): Promise<AddressSuggestion[]> => {
      if (!query || query.length < 2) return []

      // Check cache first
      const cacheKey = `${query}-${
        userLocation ? `${userLocation.lat},${userLocation.lng}` : ''
      }`
      const cached = searchCache.get(cacheKey)
      if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return cached.results
      }

      try {
        // Search all services in parallel
        const searchPromises = geocodingServices.map((service) =>
          service.search(query, userLocation || undefined).catch((error) => {
            console.warn(`Error searching ${service.name}:`, error)
            return []
          })
        )

        const results = await Promise.all(searchPromises)
        const allSuggestions = results.flat()

        // Remove duplicates and sort by relevance
        const uniqueSuggestions = allSuggestions
          .filter(
            (suggestion, index, self) =>
              index ===
              self.findIndex((s) => s.fullAddress === suggestion.fullAddress)
          )
          .sort((a, b) => {
            // Prioritize exact matches
            const aExact = a.label.toLowerCase().startsWith(query.toLowerCase())
            const bExact = b.label.toLowerCase().startsWith(query.toLowerCase())
            if (aExact && !bExact) return -1
            if (!aExact && bExact) return 1

            // Then by source preference
            const sourceOrder = ['OpenStreetMap', 'Komoot Photon']
            return sourceOrder.indexOf(a.source) - sourceOrder.indexOf(b.source)
          })
          .slice(0, 8)

        // Cache results
        searchCache.set(cacheKey, {
          results: uniqueSuggestions,
          timestamp: Date.now(),
        })

        return uniqueSuggestions
      } catch (error) {
        console.error('Error searching addresses:', error)
        return []
      }
    },
    [userLocation]
  )

  // Debounced search
  useEffect(() => {
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    if (value && value.length >= 2) {
      setIsLoading(true)
      searchTimeoutRef.current = setTimeout(async () => {
        const results = await searchAddresses(value)
        setSuggestions(results)
        setIsLoading(false)
        setShowSuggestions(true)
      }, 300)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
      setIsLoading(false)
    }

    return () => {
      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }
    }
  }, [value, searchAddresses])

  // Add to recent addresses
  const addToRecent = useCallback(
    (address: AddressSuggestion) => {
      const updated = [
        address,
        ...recentAddresses.filter((a) => a.id !== address.id),
      ].slice(0, MAX_RECENT_ADDRESSES)
      setRecentAddresses(updated)
      localStorage.setItem(RECENT_ADDRESSES_KEY, JSON.stringify(updated))
    },
    [recentAddresses]
  )

  // Handle suggestion selection
  const handleSelectSuggestion = useCallback(
    (suggestion: AddressSuggestion) => {
      onChange(suggestion.fullAddress)
      onSelect(suggestion)
      addToRecent(suggestion)
      setShowSuggestions(false)
      setSelectedIndex(-1)
      inputRef.current?.blur()
    },
    [onChange, onSelect, addToRecent]
  )

  // Handle keyboard navigation
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!showSuggestions || suggestions.length === 0) return

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex((prev) =>
            prev < suggestions.length - 1 ? prev + 1 : prev
          )
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1))
          break
        case 'Enter':
          e.preventDefault()
          if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
            handleSelectSuggestion(suggestions[selectedIndex])
          }
          break
        case 'Escape':
          setShowSuggestions(false)
          setSelectedIndex(-1)
          break
      }
    },
    [showSuggestions, suggestions, selectedIndex, handleSelectSuggestion]
  )

  // Handle input focus
  const handleFocus = useCallback(() => {
    if (value.length >= 2) {
      setShowSuggestions(true)
    } else if (recentAddresses.length > 0 && !value) {
      // Show recent addresses when input is focused and empty
      setSuggestions(
        recentAddresses.map((addr) => ({ ...addr, source: 'Recent' }))
      )
      setShowSuggestions(true)
    }
  }, [value, recentAddresses])

  // Handle input blur
  const handleBlur = useCallback(() => {
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => setShowSuggestions(false), 200)
  }, [])

  // Clear input
  const handleClear = useCallback(() => {
    onChange('')
    setSuggestions([])
    setShowSuggestions(false)
    setSelectedIndex(-1)
    inputRef.current?.focus()
  }, [onChange])

  return (
    <div className='relative'>
      <div className='relative'>
        <input
          ref={inputRef}
          type='text'
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`w-full px-4 py-3 pl-12 pr-12 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:border-transparent bg-[var(--background)] text-[var(--foreground)] placeholder-[var(--foreground)] placeholder-opacity-60 ${className}`}
        />

        <FontAwesomeIcon
          icon={faMapMarkerAlt}
          className='absolute left-4 top-1/2 transform -translate-y-1/2 text-[var(--primary)] w-4 h-4'
        />

        {isLoading && (
          <FontAwesomeIcon
            icon={faSpinner}
            className='absolute right-4 top-1/2 transform -translate-y-1/2 text-[var(--foreground)] opacity-60 w-4 h-4 animate-spin'
          />
        )}

        {!isLoading && value && (
          <button
            type='button'
            onClick={handleClear}
            className='absolute right-4 top-1/2 transform -translate-y-1/2 text-[var(--foreground)] opacity-60 hover:opacity-100 w-4 h-4 flex items-center justify-center'
          >
            <FontAwesomeIcon icon={faTimes} className='w-3 h-3' />
          </button>
        )}
      </div>

      {showSuggestions && (
        <div
          ref={suggestionsRef}
          className='absolute z-[9999] w-full mt-2 bg-[var(--background)] border border-[var(--foreground)] border-opacity-20 rounded-lg shadow-xl max-h-80 overflow-y-auto'
        >
          {suggestions.length > 0 ? (
            suggestions.map((suggestion, index) => (
              <div
                key={suggestion.id}
                className={`px-4 py-3 cursor-pointer border-b border-[var(--foreground)] border-opacity-10 last:border-b-0 hover:bg-[var(--primary)] hover:bg-opacity-10 ${
                  index === selectedIndex
                    ? 'bg-[var(--primary)] bg-opacity-10'
                    : ''
                }`}
                onClick={() => handleSelectSuggestion(suggestion)}
              >
                <div className='flex items-start gap-3'>
                  <FontAwesomeIcon
                    icon={
                      suggestion.source === 'Recent'
                        ? faHistory
                        : faMapMarkerAlt
                    }
                    className='w-4 h-4 text-[var(--primary)] mt-0.5 flex-shrink-0'
                  />
                  <div className='flex-1 min-w-0'>
                    <div className='font-medium text-[var(--foreground)] truncate'>
                      {suggestion.label}
                    </div>
                    <div className='text-sm text-[var(--foreground)] opacity-70 truncate'>
                      {suggestion.fullAddress}
                    </div>
                    <div className='flex items-center gap-2 mt-1'>
                      <span className='text-xs bg-[var(--primary)] bg-opacity-20 text-[var(--primary)] px-2 py-0.5 rounded'>
                        {suggestion.source}
                      </span>
                      {suggestion.city && (
                        <span className='text-xs text-[var(--foreground)] opacity-60'>
                          {suggestion.city}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : value.length >= 2 ? (
            <div className='px-4 py-8 text-center text-[var(--foreground)] opacity-60'>
              <FontAwesomeIcon
                icon={faSearch}
                className='w-8 h-8 mx-auto mb-2 opacity-40'
              />
              <p>No addresses found</p>
              <p className='text-sm'>Try a different search term</p>
            </div>
          ) : (
            <div className='px-4 py-8 text-center text-[var(--foreground)] opacity-60'>
              <FontAwesomeIcon
                icon={faHistory}
                className='w-8 h-8 mx-auto mb-2 opacity-40'
              />
              <p>Start typing to search addresses</p>
              <p className='text-sm'>Or select from recent addresses</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
