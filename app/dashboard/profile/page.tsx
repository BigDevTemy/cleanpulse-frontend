'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faMapMarkerAlt,
  faPlus,
  faEdit,
  faTrash,
  faCrown,
  faStar,
  faCheckCircle,
  faUser,
  faCamera,
  faEnvelope,
  faPhone,
  faSave,
  faTimes,
} from '@fortawesome/free-solid-svg-icons'
import AddressAutocomplete from '../../../components/AddressAutocomplete'

interface Address {
  id: string
  label: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
}

interface Subscription {
  id: string
  name: string
  price: number
  features: string[]
  isCurrent: boolean
}

export default function ProfilePage() {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      label: 'Home',
      street: '123 Main St, Apt 4B',
      city: 'Lagos',
      state: 'Lagos',
      zipCode: '100001',
      country: 'Nigeria',
      isDefault: true,
    },
    {
      id: '2',
      label: 'Office',
      street: '456 Business Ave, Floor 5',
      city: 'Lagos',
      state: 'Lagos',
      zipCode: '100002',
      country: 'Nigeria',
      isDefault: false,
    },
  ])

  const [subscriptions] = useState<Subscription[]>([
    {
      id: 'basic',
      name: 'Basic Plan',
      price: 9.99,
      features: ['5 washes per month', 'Standard delivery', 'Basic support'],
      isCurrent: false,
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: 19.99,
      features: [
        'Unlimited washes',
        'Express delivery',
        'Priority support',
        'Dry cleaning included',
      ],
      isCurrent: true,
    },
    {
      id: 'vip',
      name: 'VIP Plan',
      price: 39.99,
      features: [
        'Unlimited washes',
        'Same-day delivery',
        'Dedicated concierge',
        'All services included',
      ],
      isCurrent: false,
    },
  ])

  const [showAddAddress, setShowAddAddress] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [addressForm, setAddressForm] = useState({
    label: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Nigeria',
  })

  const [personalInfo, setPersonalInfo] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+234 801 234 5678',
    avatar: 'https://via.placeholder.com/120x120?text=JD',
  })

  const [editingPersonalInfo, setEditingPersonalInfo] = useState(false)
  const [personalInfoForm, setPersonalInfoForm] = useState(personalInfo)

  const handleAddAddress = () => {
    if (!addressForm.label || !addressForm.street || !addressForm.city) return

    const newAddress: Address = {
      id: Date.now().toString(),
      ...addressForm,
      isDefault: addresses.length === 0,
    }

    setAddresses([...addresses, newAddress])
    setAddressForm({
      label: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Nigeria',
    })
    setShowAddAddress(false)
  }

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address)
    setAddressForm({
      label: address.label,
      street: address.street,
      city: address.city,
      state: address.state,
      zipCode: address.zipCode,
      country: address.country,
    })
    setShowAddAddress(true)
  }

  const handleUpdateAddress = () => {
    if (!editingAddress) return

    const updatedAddresses = addresses.map((addr) =>
      addr.id === editingAddress.id ? { ...addr, ...addressForm } : addr
    )
    setAddresses(updatedAddresses)
    setEditingAddress(null)
    setAddressForm({
      label: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'Nigeria',
    })
    setShowAddAddress(false)
  }

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter((addr) => addr.id !== id))
  }

  const handleSubscribe = (planId: string) => {
    // In a real app, this would call an API
    alert(`Subscribed to ${subscriptions.find((s) => s.id === planId)?.name}`)
  }

  const handleEditPersonalInfo = () => {
    setPersonalInfoForm(personalInfo)
    setEditingPersonalInfo(true)
  }

  const handleSavePersonalInfo = () => {
    setPersonalInfo(personalInfoForm)
    setEditingPersonalInfo(false)
  }

  const handleCancelPersonalInfo = () => {
    setPersonalInfoForm(personalInfo)
    setEditingPersonalInfo(false)
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        if (e.target?.result) {
          setPersonalInfoForm({
            ...personalInfoForm,
            avatar: e.target.result as string,
          })
        }
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className='max-w-6xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Profile Settings
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Manage your personal information, addresses and subscription
          preferences
        </p>
      </div>

      {/* Personal Information Section */}
      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6 mb-8'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-xl font-semibold text-[var(--foreground)]'>
            Personal Information
          </h2>
          {!editingPersonalInfo && (
            <button
              onClick={handleEditPersonalInfo}
              className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'
            >
              <FontAwesomeIcon icon={faEdit} className='w-4 h-4' />
              Edit Profile
            </button>
          )}
        </div>

        <div className='flex flex-col md:flex-row gap-6'>
          {/* Avatar Section */}
          <div className='flex flex-col items-center md:items-start'>
            <div className='relative'>
              <img
                src={
                  editingPersonalInfo
                    ? personalInfoForm.avatar
                    : personalInfo.avatar
                }
                alt='Profile Avatar'
                className='w-24 h-24 rounded-full object-cover border-4 border-[var(--primary)]'
              />
              {editingPersonalInfo && (
                <label className='absolute bottom-0 right-0 bg-[var(--primary)] text-[var(--background)] p-2 rounded-full cursor-pointer hover:bg-[var(--accent)] transition-colors'>
                  <FontAwesomeIcon icon={faCamera} className='w-4 h-4' />
                  <input
                    type='file'
                    accept='image/*'
                    onChange={handleAvatarChange}
                    className='hidden'
                  />
                </label>
              )}
            </div>
            <p className='text-sm text-[var(--foreground)] opacity-60 mt-2'>
              Click camera to change avatar
            </p>
          </div>

          {/* Personal Info Fields */}
          <div className='flex-1 grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                First Name
              </label>
              {editingPersonalInfo ? (
                <input
                  type='text'
                  value={personalInfoForm.firstName}
                  onChange={(e) =>
                    setPersonalInfoForm({
                      ...personalInfoForm,
                      firstName: e.target.value,
                    })
                  }
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                />
              ) : (
                <div className='flex items-center gap-2 p-3 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'>
                  <FontAwesomeIcon
                    icon={faUser}
                    className='w-4 h-4 text-[var(--primary)]'
                  />
                  <span className='text-[var(--foreground)]'>
                    {personalInfo.firstName}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                Last Name
              </label>
              {editingPersonalInfo ? (
                <input
                  type='text'
                  value={personalInfoForm.lastName}
                  onChange={(e) =>
                    setPersonalInfoForm({
                      ...personalInfoForm,
                      lastName: e.target.value,
                    })
                  }
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                />
              ) : (
                <div className='flex items-center gap-2 p-3 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'>
                  <FontAwesomeIcon
                    icon={faUser}
                    className='w-4 h-4 text-[var(--primary)]'
                  />
                  <span className='text-[var(--foreground)]'>
                    {personalInfo.lastName}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                Email Address
              </label>
              {editingPersonalInfo ? (
                <input
                  type='email'
                  value={personalInfoForm.email}
                  onChange={(e) =>
                    setPersonalInfoForm({
                      ...personalInfoForm,
                      email: e.target.value,
                    })
                  }
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                />
              ) : (
                <div className='flex items-center gap-2 p-3 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'>
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className='w-4 h-4 text-[var(--primary)]'
                  />
                  <span className='text-[var(--foreground)]'>
                    {personalInfo.email}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                Phone Number
              </label>
              {editingPersonalInfo ? (
                <input
                  type='tel'
                  value={personalInfoForm.phone}
                  onChange={(e) =>
                    setPersonalInfoForm({
                      ...personalInfoForm,
                      phone: e.target.value,
                    })
                  }
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                />
              ) : (
                <div className='flex items-center gap-2 p-3 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'>
                  <FontAwesomeIcon
                    icon={faPhone}
                    className='w-4 h-4 text-[var(--primary)]'
                  />
                  <span className='text-[var(--foreground)]'>
                    {personalInfo.phone}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Edit Mode Actions */}
        {editingPersonalInfo && (
          <div className='flex gap-3 mt-6 pt-6 border-t border-[var(--foreground)] border-opacity-10'>
            <button
              onClick={handleSavePersonalInfo}
              className='px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2'
            >
              <FontAwesomeIcon icon={faSave} className='w-4 h-4' />
              Save Changes
            </button>
            <button
              onClick={handleCancelPersonalInfo}
              className='px-4 py-2 border border-[var(--foreground)] border-opacity-30 text-[var(--foreground)] rounded-lg hover:bg-[var(--foreground)] hover:bg-opacity-10 transition-colors flex items-center gap-2'
            >
              <FontAwesomeIcon icon={faTimes} className='w-4 h-4' />
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
        {/* Addresses Section */}
        <div className='space-y-6'>
          <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
            <div className='flex justify-between items-center mb-6'>
              <h2 className='text-xl font-semibold text-[var(--foreground)]'>
                My Addresses
              </h2>
              <button
                onClick={() => setShowAddAddress(true)}
                className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'
              >
                <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
                Add Address
              </button>
            </div>

            <div className='space-y-4'>
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className='p-4 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg border border-[var(--foreground)] border-opacity-10'
                >
                  <div className='flex justify-between items-start mb-2'>
                    <div className='flex items-center gap-2'>
                      <h3 className='font-medium text-[var(--foreground)]'>
                        {address.label}
                      </h3>
                      {address.isDefault && (
                        <span className='px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full'>
                          Default
                        </span>
                      )}
                    </div>
                    <div className='flex gap-2'>
                      <button
                        onClick={() => handleEditAddress(address)}
                        className='p-1 text-[var(--primary)] hover:text-[var(--accent)] transition-colors'
                      >
                        <FontAwesomeIcon icon={faEdit} className='w-4 h-4' />
                      </button>
                      <button
                        onClick={() => handleDeleteAddress(address.id)}
                        className='p-1 text-red-500 hover:text-red-700 transition-colors'
                      >
                        <FontAwesomeIcon icon={faTrash} className='w-4 h-4' />
                      </button>
                    </div>
                  </div>
                  <div className='text-sm text-[var(--foreground)] opacity-70'>
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className='w-4 h-4 mr-2'
                    />
                    {address.street}, {address.city}, {address.state}{' '}
                    {address.zipCode}, {address.country}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add/Edit Address Form */}
          {showAddAddress && (
            <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
              <h3 className='text-lg font-semibold text-[var(--foreground)] mb-4'>
                {editingAddress ? 'Edit Address' : 'Add New Address'}
              </h3>
              <div className='space-y-4'>
                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Label
                  </label>
                  <input
                    type='text'
                    value={addressForm.label}
                    onChange={(e) =>
                      setAddressForm({ ...addressForm, label: e.target.value })
                    }
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='e.g., Home, Office'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Street Address
                  </label>
                  <AddressAutocomplete
                    value={addressForm.street}
                    onChange={(value) =>
                      setAddressForm({ ...addressForm, street: value })
                    }
                    onSelect={(address) => {
                      setAddressForm({
                        ...addressForm,
                        street: address.fullAddress,
                        city: address.city || addressForm.city,
                        state: address.state || addressForm.state,
                        zipCode: addressForm.zipCode,
                        country: address.country || addressForm.country,
                      })
                    }}
                    placeholder='Enter full address with street, city, state...'
                    required
                  />
                </div>
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                      City
                    </label>
                    <input
                      type='text'
                      value={addressForm.city}
                      onChange={(e) =>
                        setAddressForm({ ...addressForm, city: e.target.value })
                      }
                      className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                      placeholder='City'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                      State
                    </label>
                    <input
                      type='text'
                      value={addressForm.state}
                      onChange={(e) =>
                        setAddressForm({
                          ...addressForm,
                          state: e.target.value,
                        })
                      }
                      className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                      placeholder='State'
                    />
                  </div>
                </div>
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                      ZIP Code
                    </label>
                    <input
                      type='text'
                      value={addressForm.zipCode}
                      onChange={(e) =>
                        setAddressForm({
                          ...addressForm,
                          zipCode: e.target.value,
                        })
                      }
                      className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                      placeholder='ZIP Code'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                      Country
                    </label>
                    <input
                      type='text'
                      value={addressForm.country}
                      onChange={(e) =>
                        setAddressForm({
                          ...addressForm,
                          country: e.target.value,
                        })
                      }
                      className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                      placeholder='Country'
                    />
                  </div>
                </div>
                <div className='flex gap-3'>
                  <button
                    onClick={
                      editingAddress ? handleUpdateAddress : handleAddAddress
                    }
                    className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors'
                  >
                    {editingAddress ? 'Update Address' : 'Add Address'}
                  </button>
                  <button
                    onClick={() => {
                      setShowAddAddress(false)
                      setEditingAddress(null)
                      setAddressForm({
                        label: '',
                        street: '',
                        city: '',
                        state: '',
                        zipCode: '',
                        country: 'Nigeria',
                      })
                    }}
                    className='px-4 py-2 border border-[var(--foreground)] border-opacity-30 text-[var(--foreground)] rounded-lg hover:bg-[var(--foreground)] hover:bg-opacity-10 transition-colors'
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Subscriptions Section */}
        <div className='space-y-6'>
          <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
            <h2 className='text-xl font-semibold text-[var(--foreground)] mb-6'>
              Current Subscription
            </h2>
            {subscriptions.find((s) => s.isCurrent) && (
              <div className='p-4 bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-lg text-white'>
                <div className='flex items-center gap-3 mb-3'>
                  <FontAwesomeIcon icon={faCrown} className='w-6 h-6' />
                  <h3 className='text-lg font-semibold'>
                    {subscriptions.find((s) => s.isCurrent)?.name}
                  </h3>
                </div>
                <p className='text-2xl font-bold mb-3'>
                  ${subscriptions.find((s) => s.isCurrent)?.price}/month
                </p>
                <ul className='space-y-1'>
                  {subscriptions
                    .find((s) => s.isCurrent)
                    ?.features.map((feature, index) => (
                      <li
                        key={index}
                        className='flex items-center gap-2 text-sm'
                      >
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className='w-4 h-4'
                        />
                        {feature}
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>

          <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
            <h2 className='text-xl font-semibold text-[var(--foreground)] mb-6'>
              Available Plans
            </h2>
            <div className='space-y-4'>
              {subscriptions
                .filter((s) => !s.isCurrent)
                .map((subscription) => (
                  <div
                    key={subscription.id}
                    className='p-4 border border-[var(--foreground)] border-opacity-10 rounded-lg hover:border-[var(--primary)] transition-colors'
                  >
                    <div className='flex justify-between items-start mb-3'>
                      <div>
                        <h3 className='font-semibold text-[var(--foreground)]'>
                          {subscription.name}
                        </h3>
                        <p className='text-lg font-bold text-[var(--primary)]'>
                          ${subscription.price}/month
                        </p>
                      </div>
                      <button
                        onClick={() => handleSubscribe(subscription.id)}
                        className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors'
                      >
                        Subscribe
                      </button>
                    </div>
                    <ul className='space-y-1'>
                      {subscription.features.map((feature, index) => (
                        <li
                          key={index}
                          className='flex items-center gap-2 text-sm text-[var(--foreground)] opacity-70'
                        >
                          <FontAwesomeIcon
                            icon={faStar}
                            className='w-3 h-3 text-[var(--primary)]'
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
