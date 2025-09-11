'use client'
import { useState, useRef } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faTshirt,
  faSocks,
  faShirt,
  faUserTie,
  faVest,
  faClock,
  faCalendarAlt,
  faMapMarkerAlt,
  faCamera,
  faPlus,
  faMinus,
  faTrash,
  faCreditCard,
  faCheckCircle,
  faInfoCircle,
  faUpload,
  faChevronLeft,
  faChevronRight,
  faMap,
  faHome,
  faBuilding,
  faStar,
} from '@fortawesome/free-solid-svg-icons'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import AddressAutocomplete from '../../../../components/AddressAutocomplete'

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

export default function NewOrderPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedService, setSelectedService] = useState('')
  const [items, setItems] = useState([
    { id: 1, type: 'Shirts', quantity: 0, price: 8.5 },
    { id: 2, type: 'Pants', quantity: 0, price: 12.0 },
    { id: 3, type: 'Suits', quantity: 0, price: 25.0 },
    { id: 4, type: 'Dresses', quantity: 0, price: 18.0 },
    { id: 5, type: 'Jackets', quantity: 0, price: 15.0 },
    { id: 6, type: 'Bed Sheets', quantity: 0, price: 20.0 },
    { id: 7, type: 'Towels', quantity: 0, price: 6.0 },
    { id: 8, type: 'Underwear', quantity: 0, price: 4.0 },
  ])

  const [specialInstructions, setSpecialInstructions] = useState('')
  const [pickupDate, setPickupDate] = useState('')
  const [pickupTime, setPickupTime] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [deliveryTime, setDeliveryTime] = useState('')
  const [stainPhotos, setStainPhotos] = useState<File[]>([])
  const [selectedAddress, setSelectedAddress] = useState('')
  const [contactName, setContactName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)
  const [successOrderId, setSuccessOrderId] = useState('')
  const [successTotal, setSuccessTotal] = useState(0)

  // Mock user addresses
  const [userAddresses, setUserAddresses] = useState([
    {
      id: '1',
      type: 'home',
      name: 'Home',
      address: '123 Main Street, Lagos, Nigeria',
      isDefault: true,
      coordinates: { lat: 6.5244, lng: 3.3792 },
    },
    {
      id: '2',
      type: 'work',
      name: 'Office',
      address: '456 Business Avenue, Victoria Island, Lagos, Nigeria',
      isDefault: false,
      coordinates: { lat: 6.4281, lng: 3.4219 },
    },
    {
      id: '3',
      type: 'other',
      name: 'Mall',
      address: '789 Shopping Center, Ikeja, Lagos, Nigeria',
      isDefault: false,
      coordinates: { lat: 6.6018, lng: 3.3515 },
    },
  ])

  const [showAddAddressModal, setShowAddAddressModal] = useState(false)
  const [newAddress, setNewAddress] = useState({
    name: '',
    type: '',
    address: '',
    coordinates: { lat: 6.5244, lng: 3.3792 },
  })
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const updateQuantity = (id: number, change: number) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      )
    )
  }

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      setStainPhotos((prev) => [...prev, ...Array.from(files)])
    }
  }

  const removePhoto = (index: number) => {
    setStainPhotos((prev) => prev.filter((_, i) => i !== index))
  }

  const calculateTotal = () => {
    const itemsTotal = items.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    )
    const serviceMultiplier =
      selectedService === 'express'
        ? 1.5
        : selectedService === 'premium'
        ? 2
        : 1
    return itemsTotal * serviceMultiplier
  }

  const services = [
    {
      id: 'wash-fold',
      name: 'Wash & Fold',
      description: 'Standard washing and folding service',
      price: 'From $8.50',
      icon: faTshirt,
      features: [
        'Machine wash',
        'Professional folding',
        'Basic stain treatment',
      ],
    },
    {
      id: 'dry-cleaning',
      name: 'Dry Cleaning',
      description: 'Professional dry cleaning for delicate items',
      price: 'From $15.00',
      icon: faUserTie,
      features: [
        'Chemical cleaning',
        'Pressing & steaming',
        'Specialized care',
      ],
    },
    {
      id: 'express',
      name: 'Express Service',
      description: 'Same-day or 24-hour rush service',
      price: 'From $12.00',
      icon: faClock,
      features: ['Priority processing', 'Same-day pickup', 'Express delivery'],
    },
    {
      id: 'premium',
      name: 'Premium Care',
      description: 'Luxury treatment for special garments',
      price: 'From $25.00',
      icon: faVest,
      features: ['Hand washing', 'Specialized detergents', 'Premium packaging'],
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Generate unique order ID
    const orderId = `ORD-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)
      .toUpperCase()}`

    // Create order object
    const orderData = {
      id: orderId,
      service: selectedService,
      serviceName: services.find((s) => s.id === selectedService)?.name || '',
      items: items.filter((item) => item.quantity > 0),
      pickup: { date: pickupDate, time: pickupTime },
      delivery: { date: deliveryDate, time: deliveryTime },
      instructions: specialInstructions,
      photos: stainPhotos.map((photo, index) => ({
        name: photo.name,
        size: photo.size,
        type: photo.type,
        url: URL.createObjectURL(photo),
      })),
      contact: { name: contactName, phone: contactPhone, email: contactEmail },
      address: selectedAddress,
      payment: paymentMethod,
      total: calculateTotal(),
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Get existing orders from localStorage
    const existingOrders = JSON.parse(
      localStorage.getItem('cleanpulse_orders') || '[]'
    )

    // Add new order to the array
    const updatedOrders = [...existingOrders, orderData]

    // Save to localStorage
    localStorage.setItem('cleanpulse_orders', JSON.stringify(updatedOrders))

    // Log success
    console.log('Order saved successfully:', orderData)

    // Set success state
    setSuccessOrderId(orderId)
    setSuccessTotal(calculateTotal())
    setShowSuccess(true)

    // Reset form after successful submission
    setSelectedService('')
    setItems(items.map((item) => ({ ...item, quantity: 0 })))
    setSpecialInstructions('')
    setPickupDate('')
    setPickupTime('')
    setDeliveryDate('')
    setDeliveryTime('')
    setStainPhotos([])
    setContactName('')
    setContactPhone('')
    setContactEmail('')
    setSelectedAddress('')
    setPaymentMethod('')

    // Auto-hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false)
    }, 5000)
  }

  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const canProceedToNext = () => {
    switch (currentStep) {
      case 1:
        return selectedService && items.some((item) => item.quantity > 0)
      case 2:
        return true // Special instructions are optional
      case 3:
        return selectedAddress
      case 4:
        return pickupDate && pickupTime && deliveryDate && deliveryTime
      case 5:
        return paymentMethod
      default:
        return false
    }
  }

  // Component for showing marker on map
  function LocationMarker() {
    return (
      <Marker
        position={[newAddress.coordinates.lat, newAddress.coordinates.lng]}
      >
        <Popup>Selected location</Popup>
      </Marker>
    )
  }

  const handleSaveAddress = () => {
    if (newAddress.name && newAddress.type && newAddress.address) {
      const addressToAdd = {
        ...newAddress,
        id: (userAddresses.length + 1).toString(),
        isDefault: false,
      }
      setUserAddresses([...userAddresses, addressToAdd])
      setShowAddAddressModal(false)
      setNewAddress({
        name: '',
        type: '',
        address: '',
        coordinates: { lat: 6.5244, lng: 3.3792 },
      })
    }
  }

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Create New Order
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Tell us about your laundry needs and we'll take care of the rest.
        </p>
      </div>

      {/* Progress Indicator */}
      <div className='mb-8'>
        <div className='flex items-center justify-between mb-4'>
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className='flex items-center'>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  step <= currentStep
                    ? 'bg-[var(--primary)] text-[var(--background)]'
                    : 'bg-[var(--foreground)] bg-opacity-20 text-[var(--foreground)] opacity-50'
                }`}
              >
                {step}
              </div>
              {step < 5 && (
                <div
                  className={`w-16 h-1 mx-2 transition-colors ${
                    step < currentStep
                      ? 'bg-[var(--primary)]'
                      : 'bg-[var(--foreground)] bg-opacity-20'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className='flex justify-between text-sm text-[var(--foreground)] opacity-70'>
          <span>Service & Items</span>
          <span>Instructions</span>
          <span>Address</span>
          <span>Schedule</span>
          <span>Payment</span>
        </div>
      </div>

      {/* Success Message */}
      {showSuccess && (
        <div className='mb-8 bg-green-50 border border-green-200 rounded-xl p-6 animate-fade-in'>
          <div className='flex items-start gap-4'>
            <div className='w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0'>
              <FontAwesomeIcon
                icon={faCheckCircle}
                className='w-6 h-6 text-green-600'
              />
            </div>
            <div className='flex-1'>
              <h3 className='text-lg font-semibold text-green-800 mb-2'>
                Order Placed Successfully! 🎉
              </h3>
              <div className='text-green-700 space-y-1'>
                <p>
                  <strong>Order ID:</strong> {successOrderId}
                </p>
                <p>
                  <strong>Total Amount:</strong> ${successTotal.toFixed(2)}
                </p>
                <p className='text-sm opacity-75 mt-2'>
                  Your order has been saved and will be processed shortly. You
                  can track your order status in the dashboard.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowSuccess(false)}
              className='text-green-400 hover:text-green-600 transition-colors'
            >
              <FontAwesomeIcon icon={faTrash} className='w-4 h-4' />
            </button>
          </div>
        </div>
      )}

      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
        {/* Step Content */}
        {currentStep === 1 && (
          <div>
            <h2 className='text-2xl font-semibold text-[var(--foreground)] mb-6'>
              Step 1: Select Service & Items
            </h2>

            {/* Service Selection */}
            <div className='mb-8'>
              <h3 className='text-lg font-medium text-[var(--foreground)] mb-4'>
                Choose Service Type
              </h3>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                {services.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedService === service.id
                        ? 'border-[var(--primary)] bg-[var(--primary)] bg-opacity-10'
                        : 'border-[var(--foreground)] border-opacity-20 hover:border-[var(--primary)]'
                    }`}
                  >
                    <FontAwesomeIcon
                      icon={service.icon}
                      className='w-8 h-8 text-[var(--primary)] mb-3'
                    />
                    <h4 className='font-semibold text-[var(--foreground)] mb-1'>
                      {service.name}
                    </h4>
                    <p className='text-sm text-[var(--foreground)] opacity-70 mb-2'>
                      {service.description}
                    </p>
                    <p className='text-sm font-medium text-[var(--primary)]'>
                      {service.price}
                    </p>
                    <ul className='text-xs text-[var(--foreground)] opacity-60 mt-2 space-y-1'>
                      {service.features.map((feature, index) => (
                        <li key={index}>• {feature}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Items Selection */}
            <div className='mb-8'>
              <h3 className='text-lg font-medium text-[var(--foreground)] mb-4'>
                Select Items
              </h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                {items.map((item) => (
                  <div
                    key={item.id}
                    className='flex items-center justify-between p-4 bg-[var(--secondary)] bg-opacity-30 rounded-lg'
                  >
                    <div>
                      <h4 className='font-medium text-[var(--foreground)]'>
                        {item.type}
                      </h4>
                      <p className='text-sm text-[var(--foreground)] opacity-70'>
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                    <div className='flex items-center gap-3'>
                      <button
                        type='button'
                        onClick={() => updateQuantity(item.id, -1)}
                        className='w-8 h-8 rounded-full bg-[var(--primary)] text-[var(--background)] flex items-center justify-center hover:bg-[var(--accent)] transition-colors'
                      >
                        <FontAwesomeIcon icon={faMinus} className='w-3 h-3' />
                      </button>
                      <span className='w-8 text-center font-medium text-[var(--foreground)]'>
                        {item.quantity}
                      </span>
                      <button
                        type='button'
                        onClick={() => updateQuantity(item.id, 1)}
                        className='w-8 h-8 rounded-full bg-[var(--primary)] text-[var(--background)] flex items-center justify-center hover:bg-[var(--accent)] transition-colors'
                      >
                        <FontAwesomeIcon icon={faPlus} className='w-3 h-3' />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stain Photos */}
            <div>
              <h3 className='text-lg font-medium text-[var(--foreground)] mb-4'>
                Stain or Dirt Photos (Optional)
              </h3>
              <p className='text-[var(--foreground)] opacity-70 mb-4'>
                Upload photos of any stains, dirt, or areas that need special
                attention. This helps us provide better care for your items.
              </p>

              <div className='border-2 border-dashed border-[var(--foreground)] border-opacity-30 rounded-lg p-8 text-center'>
                <input
                  type='file'
                  multiple
                  accept='image/*'
                  onChange={handlePhotoUpload}
                  className='hidden'
                  id='photo-upload'
                />
                <label htmlFor='photo-upload' className='cursor-pointer'>
                  <FontAwesomeIcon
                    icon={faCamera}
                    className='w-12 h-12 text-[var(--primary)] mb-4'
                  />
                  <p className='text-[var(--foreground)] font-medium mb-2'>
                    Click to upload stain photos
                  </p>
                  <p className='text-sm text-[var(--foreground)] opacity-60'>
                    PNG, JPG up to 10MB each
                  </p>
                </label>
              </div>

              {stainPhotos.length > 0 && (
                <div className='mt-4 grid grid-cols-2 md:grid-cols-4 gap-4'>
                  {stainPhotos.map((photo, index) => (
                    <div key={index} className='relative'>
                      <img
                        src={URL.createObjectURL(photo)}
                        alt={`Stain photo ${index + 1}`}
                        className='w-full h-24 object-cover rounded-lg'
                      />
                      <button
                        type='button'
                        onClick={() => removePhoto(index)}
                        className='absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors'
                      >
                        <FontAwesomeIcon icon={faTrash} className='w-3 h-3' />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className='text-2xl font-semibold text-[var(--foreground)] mb-6'>
              Step 2: Special Instructions
            </h2>

            <div className='space-y-6'>
              <div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
                <div className='flex items-start gap-3'>
                  <FontAwesomeIcon
                    icon={faInfoCircle}
                    className='w-5 h-5 text-blue-600 mt-0.5'
                  />
                  <div>
                    <h4 className='font-medium text-blue-800 mb-2'>
                      What to include in your instructions:
                    </h4>
                    <ul className='text-sm text-blue-700 space-y-1'>
                      <li>
                        • Any allergies or sensitivities to detergents/cleaning
                        products
                      </li>
                      <li>• Specific care instructions for delicate items</li>
                      <li>• Preferred water temperature for washing</li>
                      <li>• Any items that should not be washed together</li>
                      <li>• Preferred folding or packaging style</li>
                      <li>• Any stains that need extra attention</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                  Special Care Instructions
                </label>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  rows={6}
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  placeholder='Please describe any special care instructions, allergies, or specific requirements for your laundry...'
                />
                <p className='text-xs text-[var(--foreground)] opacity-60 mt-2'>
                  This information helps us provide the best possible care for
                  your items.
                </p>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h2 className='text-2xl font-semibold text-[var(--foreground)] mb-6'>
              Step 3: Select Address
            </h2>

            <div className='space-y-6'>
              <div className='bg-blue-50 border border-blue-200 rounded-lg p-4'>
                <div className='flex items-start gap-3'>
                  <FontAwesomeIcon
                    icon={faMap}
                    className='w-5 h-5 text-blue-600 mt-0.5'
                  />
                  <div>
                    <h4 className='font-medium text-blue-800 mb-2'>
                      Address Selection:
                    </h4>
                    <p className='text-sm text-blue-700'>
                      Choose from your saved addresses or add a new one. The
                      default address will be pre-selected for convenience.
                    </p>
                  </div>
                </div>
              </div>

              <div className='space-y-3'>
                {userAddresses.map((address) => (
                  <div
                    key={address.id}
                    onClick={() => setSelectedAddress(address.address)}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      selectedAddress === address.address
                        ? 'border-[var(--primary)] bg-[var(--primary)] bg-opacity-5'
                        : 'border-[var(--foreground)] border-opacity-20 hover:border-[var(--primary)]'
                    }`}
                  >
                    <div className='flex items-center justify-between'>
                      <div className='flex items-center gap-3'>
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            address.type === 'home'
                              ? 'bg-blue-100 text-blue-600'
                              : address.type === 'work'
                              ? 'bg-green-100 text-green-600'
                              : 'bg-purple-100 text-purple-600'
                          }`}
                        >
                          <FontAwesomeIcon
                            icon={
                              address.type === 'home'
                                ? faHome
                                : address.type === 'work'
                                ? faBuilding
                                : faMap
                            }
                            className='w-5 h-5'
                          />
                        </div>
                        <div>
                          <div className='flex items-center gap-2'>
                            <h4 className='font-medium text-[var(--foreground)]'>
                              {address.name}
                            </h4>
                            {address.isDefault && (
                              <span className='px-2 py-1 bg-[var(--primary)] text-[var(--background)] text-xs rounded-full'>
                                Default
                              </span>
                            )}
                          </div>
                          <p className='text-sm text-[var(--foreground)] opacity-70'>
                            {address.address}
                          </p>
                        </div>
                      </div>
                      <div className='flex items-center gap-2'>
                        {selectedAddress === address.address && (
                          <FontAwesomeIcon
                            icon={faCheckCircle}
                            className='w-5 h-5 text-[var(--primary)]'
                          />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className='border-t border-[var(--foreground)] border-opacity-20 pt-6'>
                <button
                  onClick={() => setShowAddAddressModal(true)}
                  className='w-full py-3 border-2 border-dashed border-[var(--primary)] text-[var(--primary)] rounded-lg hover:bg-[var(--primary)] hover:text-[var(--background)] transition-colors font-medium'
                >
                  + Add New Address
                </button>
                <p className='text-xs text-[var(--foreground)] opacity-60 mt-2 text-center'>
                  Add a new address for pickup and delivery
                </p>
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <h2 className='text-2xl font-semibold text-[var(--foreground)] mb-6'>
              Step 4: Schedule Pickup & Delivery
            </h2>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
              <div className='bg-[var(--secondary)] bg-opacity-30 rounded-lg p-6'>
                <h3 className='text-lg font-medium text-[var(--foreground)] mb-4 flex items-center gap-2'>
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    className='w-5 h-5 text-[var(--primary)]'
                  />
                  Pickup Details
                </h3>
                <div className='space-y-4'>
                  <div>
                    <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                      Pickup Date
                    </label>
                    <input
                      type='date'
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                      required
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                      Pickup Time
                    </label>
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                      required
                    >
                      <option value=''>Select time</option>
                      <option value='09:00'>9:00 AM</option>
                      <option value='10:00'>10:00 AM</option>
                      <option value='11:00'>11:00 AM</option>
                      <option value='12:00'>12:00 PM</option>
                      <option value='13:00'>1:00 PM</option>
                      <option value='14:00'>2:00 PM</option>
                      <option value='15:00'>3:00 PM</option>
                      <option value='16:00'>4:00 PM</option>
                      <option value='17:00'>5:00 PM</option>
                      <option value='18:00'>6:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className='bg-[var(--secondary)] bg-opacity-30 rounded-lg p-6'>
                <h3 className='text-lg font-medium text-[var(--foreground)] mb-4 flex items-center gap-2'>
                  <FontAwesomeIcon
                    icon={faCalendarAlt}
                    className='w-5 h-5 text-[var(--primary)]'
                  />
                  Delivery Details
                </h3>
                <div className='space-y-4'>
                  <div>
                    <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                      Delivery Date
                    </label>
                    <input
                      type='date'
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                      required
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                      Delivery Time
                    </label>
                    <select
                      value={deliveryTime}
                      onChange={(e) => setDeliveryTime(e.target.value)}
                      className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                      required
                    >
                      <option value=''>Select time</option>
                      <option value='09:00'>9:00 AM</option>
                      <option value='10:00'>10:00 AM</option>
                      <option value='11:00'>11:00 AM</option>
                      <option value='12:00'>12:00 PM</option>
                      <option value='13:00'>1:00 PM</option>
                      <option value='14:00'>2:00 PM</option>
                      <option value='15:00'>3:00 PM</option>
                      <option value='16:00'>4:00 PM</option>
                      <option value='17:00'>5:00 PM</option>
                      <option value='18:00'>6:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div>
            <h2 className='text-2xl font-semibold text-[var(--foreground)] mb-6'>
              Step 5: Order Summary & Payment
            </h2>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
              <div>
                <h3 className='text-lg font-medium text-[var(--foreground)] mb-4'>
                  Order Summary
                </h3>
                <div className='space-y-3'>
                  {items
                    .filter((item) => item.quantity > 0)
                    .map((item) => (
                      <div
                        key={item.id}
                        className='flex justify-between text-[var(--foreground)]'
                      >
                        <span>
                          {item.type} x{item.quantity}
                        </span>
                        <span>${(item.quantity * item.price).toFixed(2)}</span>
                      </div>
                    ))}
                  {selectedService && (
                    <div className='flex justify-between text-[var(--foreground)] font-medium pt-2 border-t border-[var(--foreground)] border-opacity-20'>
                      <span>
                        Service:{' '}
                        {services.find((s) => s.id === selectedService)?.name}
                      </span>
                      <span>
                        {selectedService === 'express'
                          ? '+50%'
                          : selectedService === 'premium'
                          ? '+100%'
                          : '+0%'}
                      </span>
                    </div>
                  )}
                  <div className='flex justify-between text-xl font-bold text-[var(--primary)] pt-2 border-t border-[var(--foreground)] border-opacity-20'>
                    <span>Total</span>
                    <span>${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className='text-lg font-medium text-[var(--foreground)] mb-4'>
                  Payment Method
                </h3>
                <div className='space-y-3'>
                  {[
                    'Credit Card',
                    'Debit Card',
                    'PayPal',
                    'Cash on Delivery',
                  ].map((method) => (
                    <label key={method} className='flex items-center'>
                      <input
                        type='radio'
                        name='payment'
                        value={method.toLowerCase().replace(' ', '-')}
                        checked={
                          paymentMethod ===
                          method.toLowerCase().replace(' ', '-')
                        }
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className='mr-3'
                        required
                      />
                      <span className='text-[var(--foreground)]'>{method}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className='flex justify-between mt-8'>
        <button
          type='button'
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors ${
            currentStep === 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-[var(--secondary)] text-[var(--foreground)] hover:bg-[var(--primary)] hover:text-[var(--background)]'
          }`}
        >
          <FontAwesomeIcon icon={faChevronLeft} className='w-4 h-4' />
          Previous
        </button>

        {currentStep < 5 ? (
          <button
            type='button'
            onClick={nextStep}
            disabled={!canProceedToNext()}
            className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors ${
              !canProceedToNext()
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-[var(--primary)] text-[var(--background)] hover:bg-[var(--accent)]'
            }`}
          >
            Next
            <FontAwesomeIcon icon={faChevronRight} className='w-4 h-4' />
          </button>
        ) : (
          <button
            type='button'
            onClick={handleSubmit}
            disabled={!canProceedToNext()}
            className={`px-8 py-3 rounded-lg font-medium flex items-center gap-2 transition-colors ${
              !canProceedToNext()
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-[var(--primary)] text-[var(--background)] hover:bg-[var(--accent)]'
            }`}
          >
            <FontAwesomeIcon icon={faCheckCircle} className='w-5 h-5' />
            Place Order - ${calculateTotal().toFixed(2)}
          </button>
        )}
      </div>

      {/* Add Address Modal */}
      {showAddAddressModal && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50'>
          <div className='bg-[var(--background)] rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto'>
            <h3 className='text-xl font-semibold text-[var(--foreground)] mb-4'>
              Add New Address
            </h3>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                  Address Name
                </label>
                <input
                  type='text'
                  value={newAddress.name}
                  onChange={(e) =>
                    setNewAddress((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  placeholder='e.g. Home, Office'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                  Address Type
                </label>
                <select
                  value={newAddress.type}
                  onChange={(e) =>
                    setNewAddress((prev) => ({ ...prev, type: e.target.value }))
                  }
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                >
                  <option value=''>Select type</option>
                  <option value='home'>Home</option>
                  <option value='work'>Work</option>
                  <option value='school'>School</option>
                  <option value='other'>Other</option>
                </select>
              </div>
              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                  Full Address
                </label>
                <AddressAutocomplete
                  value={newAddress.address}
                  onChange={(value) =>
                    setNewAddress((prev) => ({ ...prev, address: value }))
                  }
                  onSelect={(address) => {
                    setNewAddress((prev) => ({
                      ...prev,
                      address: address.fullAddress,
                      coordinates: { lat: address.lat, lng: address.lng },
                    }))
                  }}
                  placeholder='Enter full address with street, city, state...'
                  required
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                  Select Location on Map
                </label>
                <div className='h-64 rounded-lg overflow-hidden border border-[var(--foreground)] border-opacity-30'>
                  <MapContainer
                    center={[
                      newAddress.coordinates.lat,
                      newAddress.coordinates.lng,
                    ]}
                    zoom={13}
                    style={{ height: '100%', width: '100%' }}
                  >
                    <TileLayer
                      url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <LocationMarker />
                  </MapContainer>
                </div>
                <p className='text-xs text-[var(--foreground)] opacity-60 mt-2'>
                  The map will update automatically when you select an address
                  from the suggestions
                </p>
              </div>
            </div>
            <div className='flex justify-end gap-3 mt-6'>
              <button
                onClick={() => setShowAddAddressModal(false)}
                className='px-4 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg text-[var(--foreground)] hover:bg-[var(--foreground)] hover:bg-opacity-10 transition-colors'
              >
                Cancel
              </button>
              <button
                onClick={handleSaveAddress}
                className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors'
              >
                Save Address
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
