'use client'

import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faPlus,
  faEdit,
  faTrash,
  faSearch,
  faMapMarkerAlt,
  faCheckCircle,
  faTimes,
  faSave,
  faFilter,
  faDownload,
  faUpload,
} from '@fortawesome/free-solid-svg-icons'

interface Zipcode {
  id: string
  code: string
  city: string
  state: string
  country: string
  latitude?: number
  longitude?: number
  isActive: boolean
  deliveryFee: number
  estimatedDeliveryTime: string
  serviceAreas: string[]
  createdAt: string
  updatedAt: string
}

export default function AdminZipcodesPage() {
  const [zipcodes, setZipcodes] = useState<Zipcode[]>([])
  const [filteredZipcodes, setFilteredZipcodes] = useState<Zipcode[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingZipcode, setEditingZipcode] = useState<Zipcode | null>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(
    null
  )
  const [isLoading, setIsLoading] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    city: '',
    state: '',
    country: 'Nigeria',
    latitude: '',
    longitude: '',
    deliveryFee: '',
    estimatedDeliveryTime: '2-3 hours',
    serviceAreas: '',
    isActive: true,
  })

  // Load zipcodes on component mount
  useEffect(() => {
    loadZipcodes()
  }, [])

  // Filter zipcodes based on search and status
  useEffect(() => {
    let filtered = zipcodes

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (zipcode) =>
          zipcode.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
          zipcode.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
          zipcode.state.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((zipcode) =>
        statusFilter === 'active' ? zipcode.isActive : !zipcode.isActive
      )
    }

    setFilteredZipcodes(filtered)
  }, [zipcodes, searchTerm, statusFilter])

  const loadZipcodes = () => {
    const stored = localStorage.getItem('admin_zipcodes')
    if (stored) {
      try {
        const parsed = JSON.parse(stored)
        setZipcodes(parsed)
      } catch (error) {
        console.error('Error loading zipcodes:', error)
      }
    }
  }

  const saveZipcodes = (updatedZipcodes: Zipcode[]) => {
    localStorage.setItem('admin_zipcodes', JSON.stringify(updatedZipcodes))
    setZipcodes(updatedZipcodes)
  }

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target
    const checked =
      type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const resetForm = () => {
    setFormData({
      code: '',
      city: '',
      state: '',
      country: 'Nigeria',
      latitude: '',
      longitude: '',
      deliveryFee: '',
      estimatedDeliveryTime: '2-3 hours',
      serviceAreas: '',
      isActive: true,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    const zipcodeData: Zipcode = {
      id: editingZipcode?.id || Date.now().toString(),
      code: formData.code,
      city: formData.city,
      state: formData.state,
      country: formData.country,
      latitude: formData.latitude ? parseFloat(formData.latitude) : undefined,
      longitude: formData.longitude
        ? parseFloat(formData.longitude)
        : undefined,
      deliveryFee: parseFloat(formData.deliveryFee) || 0,
      estimatedDeliveryTime: formData.estimatedDeliveryTime,
      serviceAreas: formData.serviceAreas
        .split(',')
        .map((area) => area.trim())
        .filter((area) => area),
      isActive: formData.isActive,
      createdAt: editingZipcode?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    let updatedZipcodes: Zipcode[]

    if (editingZipcode) {
      // Update existing zipcode
      updatedZipcodes = zipcodes.map((zipcode) =>
        zipcode.id === editingZipcode.id ? zipcodeData : zipcode
      )
    } else {
      // Add new zipcode
      updatedZipcodes = [...zipcodes, zipcodeData]
    }

    saveZipcodes(updatedZipcodes)
    setShowAddModal(false)
    setEditingZipcode(null)
    resetForm()
    setIsLoading(false)
  }

  const handleEdit = (zipcode: Zipcode) => {
    setEditingZipcode(zipcode)
    setFormData({
      code: zipcode.code,
      city: zipcode.city,
      state: zipcode.state,
      country: zipcode.country,
      latitude: zipcode.latitude?.toString() || '',
      longitude: zipcode.longitude?.toString() || '',
      deliveryFee: zipcode.deliveryFee.toString(),
      estimatedDeliveryTime: zipcode.estimatedDeliveryTime,
      serviceAreas: zipcode.serviceAreas.join(', '),
      isActive: zipcode.isActive,
    })
    setShowAddModal(true)
  }

  const handleDelete = (id: string) => {
    const updatedZipcodes = zipcodes.filter((zipcode) => zipcode.id !== id)
    saveZipcodes(updatedZipcodes)
    setShowDeleteConfirm(null)
  }

  const toggleStatus = (id: string) => {
    const updatedZipcodes = zipcodes.map((zipcode) =>
      zipcode.id === id
        ? {
            ...zipcode,
            isActive: !zipcode.isActive,
            updatedAt: new Date().toISOString(),
          }
        : zipcode
    )
    saveZipcodes(updatedZipcodes)
  }

  const exportZipcodes = () => {
    const dataStr = JSON.stringify(zipcodes, null, 2)
    const dataUri =
      'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr)

    const exportFileDefaultName = `zipcodes_export_${
      new Date().toISOString().split('T')[0]
    }.json`

    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  const importZipcodes = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string)
          if (Array.isArray(imported)) {
            saveZipcodes([...zipcodes, ...imported])
            alert('Zipcodes imported successfully!')
          }
        } catch (error) {
          alert('Error importing zipcodes. Please check the file format.')
        }
      }
      reader.readAsText(file)
    }
  }

  return (
    <div className='max-w-7xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Zipcode Management
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Manage service areas and delivery zones for your laundry business
        </p>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Total Zipcodes
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>
                {zipcodes.length}
              </p>
            </div>
            <FontAwesomeIcon
              icon={faMapMarkerAlt}
              className='w-8 h-8 text-blue-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Active Areas
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>
                {zipcodes.filter((z) => z.isActive).length}
              </p>
            </div>
            <FontAwesomeIcon
              icon={faCheckCircle}
              className='w-8 h-8 text-green-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Avg Delivery Fee
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>
                ₦
                {zipcodes.length > 0
                  ? Math.round(
                      zipcodes.reduce((sum, z) => sum + z.deliveryFee, 0) /
                        zipcodes.length
                    )
                  : 0}
              </p>
            </div>
            <FontAwesomeIcon
              icon={faMapMarkerAlt}
              className='w-8 h-8 text-purple-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Inactive Areas
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>
                {zipcodes.filter((z) => !z.isActive).length}
              </p>
            </div>
            <FontAwesomeIcon icon={faTimes} className='w-8 h-8 text-red-500' />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6 mb-6'>
        <div className='flex flex-col lg:flex-row gap-4 items-center justify-between'>
          <div className='flex flex-col sm:flex-row gap-4 items-center flex-1'>
            {/* Search */}
            <div className='relative flex-1 max-w-md'>
              <FontAwesomeIcon
                icon={faSearch}
                className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'
              />
              <input
                type='text'
                placeholder='Search zipcodes, cities...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-full pl-10 pr-4 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
              />
            </div>

            {/* Status Filter */}
            <div className='relative'>
              <FontAwesomeIcon
                icon={faFilter}
                className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400'
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className='pl-10 pr-4 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
              >
                <option value='all'>All Status</option>
                <option value='active'>Active Only</option>
                <option value='inactive'>Inactive Only</option>
              </select>
            </div>
          </div>

          <div className='flex gap-3'>
            {/* Import */}
            <label className='px-4 py-2 border border-[var(--primary)] text-[var(--primary)] rounded-lg hover:bg-[var(--primary)] hover:text-[var(--background)] transition-colors cursor-pointer flex items-center gap-2'>
              <FontAwesomeIcon icon={faUpload} className='w-4 h-4' />
              Import
              <input
                type='file'
                accept='.json'
                onChange={importZipcodes}
                className='hidden'
              />
            </label>

            {/* Export */}
            <button
              onClick={exportZipcodes}
              className='px-4 py-2 border border-[var(--primary)] text-[var(--primary)] rounded-lg hover:bg-[var(--primary)] hover:text-[var(--background)] transition-colors flex items-center gap-2'
            >
              <FontAwesomeIcon icon={faDownload} className='w-4 h-4' />
              Export
            </button>

            {/* Add New */}
            <button
              onClick={() => {
                resetForm()
                setEditingZipcode(null)
                setShowAddModal(true)
              }}
              className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'
            >
              <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
              Add Zipcode
            </button>
          </div>
        </div>
      </div>

      {/* Zipcodes Table */}
      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead className='bg-[var(--dashboard-color1)] bg-opacity-30'>
              <tr>
                <th className='px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]'>
                  Zipcode
                </th>
                <th className='px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]'>
                  Location
                </th>
                <th className='px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]'>
                  Delivery
                </th>
                <th className='px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]'>
                  Status
                </th>
                <th className='px-6 py-4 text-left text-sm font-semibold text-[var(--foreground)]'>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-[var(--foreground)] divide-opacity-10'>
              {filteredZipcodes.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className='px-6 py-12 text-center text-[var(--foreground)] opacity-60'
                  >
                    {zipcodes.length === 0
                      ? 'No zipcodes added yet. Click "Add Zipcode" to get started.'
                      : 'No zipcodes match your search criteria.'}
                  </td>
                </tr>
              ) : (
                filteredZipcodes.map((zipcode) => (
                  <tr
                    key={zipcode.id}
                    className='hover:bg-[var(--dashboard-color1)] hover:bg-opacity-20'
                  >
                    <td className='px-6 py-4'>
                      <div className='font-semibold text-[var(--foreground)]'>
                        {zipcode.code}
                      </div>
                      <div className='text-sm text-[var(--foreground)] opacity-60'>
                        {zipcode.country}
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='text-[var(--foreground)]'>
                        {zipcode.city}
                      </div>
                      <div className='text-sm text-[var(--foreground)] opacity-60'>
                        {zipcode.state}
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='text-[var(--foreground)]'>
                        ₦{zipcode.deliveryFee}
                      </div>
                      <div className='text-sm text-[var(--foreground)] opacity-60'>
                        {zipcode.estimatedDeliveryTime}
                      </div>
                    </td>
                    <td className='px-6 py-4'>
                      <button
                        onClick={() => toggleStatus(zipcode.id)}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          zipcode.isActive
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {zipcode.isActive ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className='px-6 py-4'>
                      <div className='flex items-center gap-2'>
                        <button
                          onClick={() => handleEdit(zipcode)}
                          className='p-2 text-[var(--primary)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                          title='Edit'
                        >
                          <FontAwesomeIcon icon={faEdit} className='w-4 h-4' />
                        </button>
                        <button
                          onClick={() => setShowDeleteConfirm(zipcode.id)}
                          className='p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors'
                          title='Delete'
                        >
                          <FontAwesomeIcon icon={faTrash} className='w-4 h-4' />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showAddModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-[var(--background)] rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
            <h3 className='text-xl font-semibold text-[var(--foreground)] mb-6'>
              {editingZipcode ? 'Edit Zipcode' : 'Add New Zipcode'}
            </h3>

            <form onSubmit={handleSubmit} className='space-y-4'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Zipcode *
                  </label>
                  <input
                    type='text'
                    name='code'
                    value={formData.code}
                    onChange={handleInputChange}
                    required
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='e.g., 100001'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    City *
                  </label>
                  <input
                    type='text'
                    name='city'
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='e.g., Lagos'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    State *
                  </label>
                  <input
                    type='text'
                    name='state'
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='e.g., Lagos'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Country
                  </label>
                  <select
                    name='country'
                    value={formData.country}
                    onChange={handleInputChange}
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  >
                    <option value='Nigeria'>Nigeria</option>
                    <option value='Ghana'>Ghana</option>
                    <option value='Kenya'>Kenya</option>
                    <option value='South Africa'>South Africa</option>
                  </select>
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Latitude (Optional)
                  </label>
                  <input
                    type='number'
                    name='latitude'
                    value={formData.latitude}
                    onChange={handleInputChange}
                    step='any'
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='e.g., 6.5244'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Longitude (Optional)
                  </label>
                  <input
                    type='number'
                    name='longitude'
                    value={formData.longitude}
                    onChange={handleInputChange}
                    step='any'
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='e.g., 3.3792'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Delivery Fee (₦)
                  </label>
                  <input
                    type='number'
                    name='deliveryFee'
                    value={formData.deliveryFee}
                    onChange={handleInputChange}
                    min='0'
                    step='0.01'
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='e.g., 500'
                  />
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Estimated Delivery Time
                  </label>
                  <select
                    name='estimatedDeliveryTime'
                    value={formData.estimatedDeliveryTime}
                    onChange={handleInputChange}
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  >
                    <option value='1-2 hours'>1-2 hours</option>
                    <option value='2-3 hours'>2-3 hours</option>
                    <option value='3-5 hours'>3-5 hours</option>
                    <option value='Same day'>Same day</option>
                    <option value='Next day'>Next day</option>
                  </select>
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                  Service Areas (Optional)
                </label>
                <textarea
                  name='serviceAreas'
                  value={formData.serviceAreas}
                  onChange={handleInputChange}
                  rows={3}
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  placeholder='Enter specific areas within this zipcode (comma-separated)'
                />
                <p className='text-xs text-[var(--foreground)] opacity-60 mt-1'>
                  e.g., Victoria Island, Ikoyi, Lekki Phase 1
                </p>
              </div>

              <div className='flex items-center'>
                <input
                  type='checkbox'
                  name='isActive'
                  checked={formData.isActive}
                  onChange={handleInputChange}
                  className='mr-2'
                />
                <label className='text-sm text-[var(--foreground)]'>
                  Active (customers can place orders in this area)
                </label>
              </div>

              <div className='flex justify-end gap-3 pt-4 border-t border-[var(--foreground)] border-opacity-20'>
                <button
                  type='button'
                  onClick={() => {
                    setShowAddModal(false)
                    setEditingZipcode(null)
                    resetForm()
                  }}
                  className='px-4 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg text-[var(--foreground)] hover:bg-[var(--foreground)] hover:bg-opacity-10 transition-colors'
                >
                  Cancel
                </button>
                <button
                  type='submit'
                  disabled={isLoading}
                  className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2 disabled:opacity-50'
                >
                  {isLoading ? (
                    <>
                      <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faSave} className='w-4 h-4' />
                      {editingZipcode ? 'Update' : 'Create'} Zipcode
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-[var(--background)] rounded-xl p-6 w-full max-w-md'>
            <h3 className='text-lg font-semibold text-[var(--foreground)] mb-4'>
              Confirm Delete
            </h3>
            <p className='text-[var(--foreground)] opacity-70 mb-6'>
              Are you sure you want to delete this zipcode? This action cannot
              be undone and may affect existing orders.
            </p>
            <div className='flex justify-end gap-3'>
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className='px-4 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg text-[var(--foreground)] hover:bg-[var(--foreground)] hover:bg-opacity-10 transition-colors'
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(showDeleteConfirm)}
                className='px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors'
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
