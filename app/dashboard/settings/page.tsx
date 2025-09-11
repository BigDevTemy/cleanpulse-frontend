'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBell,
  faShieldAlt,
  faGlobe,
  faCreditCard,
  faUser,
  faToggleOn,
  faToggleOff,
  faChevronDown,
  faChevronRight,
  faSave,
  faDownload,
  faTrashAlt,
  faKey,
  faMobileAlt,
  faEnvelope,
  faMapMarkerAlt,
  faLanguage,
  faPalette,
  faClock,
} from '@fortawesome/free-solid-svg-icons'

interface NotificationSettings {
  orderUpdates: boolean
  deliveryAlerts: boolean
  promotionalEmails: boolean
  smsNotifications: boolean
  pushNotifications: boolean
  weeklySummary: boolean
}

interface PrivacySettings {
  dataSharing: boolean
  marketingCommunications: boolean
  locationTracking: boolean
  analyticsTracking: boolean
  thirdPartySharing: boolean
}

interface AppPreferences {
  language: string
  currency: string
  timeZone: string
  theme: string
  dateFormat: string
}

export default function SettingsPage() {
  const [notifications, setNotifications] = useState<NotificationSettings>({
    orderUpdates: true,
    deliveryAlerts: true,
    promotionalEmails: false,
    smsNotifications: true,
    pushNotifications: true,
    weeklySummary: true,
  })

  const [privacy, setPrivacy] = useState<PrivacySettings>({
    dataSharing: false,
    marketingCommunications: false,
    locationTracking: true,
    analyticsTracking: true,
    thirdPartySharing: false,
  })

  const [preferences, setPreferences] = useState<AppPreferences>({
    language: 'en',
    currency: 'NGN',
    timeZone: 'Africa/Lagos',
    theme: 'system',
    dateFormat: 'DD/MM/YYYY',
  })

  const [expandedSections, setExpandedSections] = useState({
    notifications: true,
    privacy: false,
    security: false,
    preferences: false,
    payment: false,
    account: false,
  })

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev],
    }))
  }

  const toggleNotification = (key: keyof NotificationSettings) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const togglePrivacy = (key: keyof PrivacySettings) => {
    setPrivacy((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handlePreferenceChange = (key: keyof AppPreferences, value: string) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleSaveSettings = () => {
    // In a real app, this would save to backend
    alert('Settings saved successfully!')
  }

  const handleExportData = () => {
    alert(
      'Data export request submitted. You will receive an email with your data.'
    )
  }

  const handleDeleteAccount = () => {
    if (
      confirm(
        'Are you sure you want to delete your account? This action cannot be undone.'
      )
    ) {
      alert(
        'Account deletion request submitted. You will receive a confirmation email.'
      )
    }
  }

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Settings
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Manage your account preferences and privacy settings
        </p>
      </div>

      <div className='space-y-6'>
        {/* Notifications Section */}
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm'>
          <div
            className='flex items-center justify-between p-6 cursor-pointer hover:bg-[var(--dashboard-color1)] hover:bg-opacity-20 transition-colors'
            onClick={() => toggleSection('notifications')}
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center'>
                <FontAwesomeIcon
                  icon={faBell}
                  className='w-5 h-5 text-blue-600'
                />
              </div>
              <div>
                <h2 className='text-xl font-semibold text-[var(--foreground)]'>
                  Notifications
                </h2>
                <p className='text-sm text-[var(--foreground)] opacity-70'>
                  Control how you receive updates about your orders
                </p>
              </div>
            </div>
            <FontAwesomeIcon
              icon={
                expandedSections.notifications ? faChevronDown : faChevronRight
              }
              className='w-5 h-5 text-[var(--foreground)] opacity-60'
            />
          </div>

          {expandedSections.notifications && (
            <div className='px-6 pb-6 space-y-4'>
              {Object.entries(notifications).map(([key, value]) => (
                <div
                  key={key}
                  className='flex items-center justify-between py-3'
                >
                  <div>
                    <h3 className='font-medium text-[var(--foreground)] capitalize'>
                      {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                    </h3>
                    <p className='text-sm text-[var(--foreground)] opacity-60'>
                      {key === 'orderUpdates' &&
                        'Get notified when your order status changes'}
                      {key === 'deliveryAlerts' &&
                        'Receive alerts when your laundry is out for delivery'}
                      {key === 'promotionalEmails' &&
                        'Receive special offers and promotions'}
                      {key === 'smsNotifications' &&
                        'Get important updates via SMS'}
                      {key === 'pushNotifications' &&
                        'Receive push notifications on your device'}
                      {key === 'weeklySummary' &&
                        'Weekly summary of your laundry activity'}
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      toggleNotification(key as keyof NotificationSettings)
                    }
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      value ? 'bg-[var(--primary)]' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Privacy Section */}
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm'>
          <div
            className='flex items-center justify-between p-6 cursor-pointer hover:bg-[var(--dashboard-color1)] hover:bg-opacity-20 transition-colors'
            onClick={() => toggleSection('privacy')}
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center'>
                <FontAwesomeIcon
                  icon={faShieldAlt}
                  className='w-5 h-5 text-green-600'
                />
              </div>
              <div>
                <h2 className='text-xl font-semibold text-[var(--foreground)]'>
                  Privacy & Data
                </h2>
                <p className='text-sm text-[var(--foreground)] opacity-70'>
                  Control your data sharing and privacy preferences
                </p>
              </div>
            </div>
            <FontAwesomeIcon
              icon={expandedSections.privacy ? faChevronDown : faChevronRight}
              className='w-5 h-5 text-[var(--foreground)] opacity-60'
            />
          </div>

          {expandedSections.privacy && (
            <div className='px-6 pb-6 space-y-4'>
              {Object.entries(privacy).map(([key, value]) => (
                <div
                  key={key}
                  className='flex items-center justify-between py-3'
                >
                  <div>
                    <h3 className='font-medium text-[var(--foreground)] capitalize'>
                      {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                    </h3>
                    <p className='text-sm text-[var(--foreground)] opacity-60'>
                      {key === 'dataSharing' &&
                        'Allow sharing anonymized data for service improvement'}
                      {key === 'marketingCommunications' &&
                        'Receive marketing emails and newsletters'}
                      {key === 'locationTracking' &&
                        'Use location for better delivery estimates'}
                      {key === 'analyticsTracking' &&
                        'Help improve our service with usage analytics'}
                      {key === 'thirdPartySharing' &&
                        'Share data with trusted third-party partners'}
                    </p>
                  </div>
                  <button
                    onClick={() => togglePrivacy(key as keyof PrivacySettings)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      value ? 'bg-[var(--primary)]' : 'bg-gray-200'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* App Preferences Section */}
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm'>
          <div
            className='flex items-center justify-between p-6 cursor-pointer hover:bg-[var(--dashboard-color1)] hover:bg-opacity-20 transition-colors'
            onClick={() => toggleSection('preferences')}
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center'>
                <FontAwesomeIcon
                  icon={faGlobe}
                  className='w-5 h-5 text-purple-600'
                />
              </div>
              <div>
                <h2 className='text-xl font-semibold text-[var(--foreground)]'>
                  App Preferences
                </h2>
                <p className='text-sm text-[var(--foreground)] opacity-70'>
                  Customize your app experience
                </p>
              </div>
            </div>
            <FontAwesomeIcon
              icon={
                expandedSections.preferences ? faChevronDown : faChevronRight
              }
              className='w-5 h-5 text-[var(--foreground)] opacity-60'
            />
          </div>

          {expandedSections.preferences && (
            <div className='px-6 pb-6 space-y-4'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                    Language
                  </label>
                  <select
                    value={preferences.language}
                    onChange={(e) =>
                      handlePreferenceChange('language', e.target.value)
                    }
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  >
                    <option value='en'>English</option>
                    <option value='fr'>Français</option>
                    <option value='es'>Español</option>
                    <option value='de'>Deutsch</option>
                  </select>
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                    Currency
                  </label>
                  <select
                    value={preferences.currency}
                    onChange={(e) =>
                      handlePreferenceChange('currency', e.target.value)
                    }
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  >
                    <option value='NGN'>NGN (₦)</option>
                    <option value='USD'>USD ($)</option>
                    <option value='EUR'>EUR (€)</option>
                    <option value='GBP'>GBP (£)</option>
                  </select>
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                    Time Zone
                  </label>
                  <select
                    value={preferences.timeZone}
                    onChange={(e) =>
                      handlePreferenceChange('timeZone', e.target.value)
                    }
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  >
                    <option value='Africa/Lagos'>West Africa Time (WAT)</option>
                    <option value='UTC'>UTC</option>
                    <option value='America/New_York'>Eastern Time</option>
                    <option value='Europe/London'>Greenwich Mean Time</option>
                  </select>
                </div>

                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-2'>
                    Date Format
                  </label>
                  <select
                    value={preferences.dateFormat}
                    onChange={(e) =>
                      handlePreferenceChange('dateFormat', e.target.value)
                    }
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  >
                    <option value='DD/MM/YYYY'>DD/MM/YYYY</option>
                    <option value='MM/DD/YYYY'>MM/DD/YYYY</option>
                    <option value='YYYY-MM-DD'>YYYY-MM-DD</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Security Section */}
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm'>
          <div
            className='flex items-center justify-between p-6 cursor-pointer hover:bg-[var(--dashboard-color1)] hover:bg-opacity-20 transition-colors'
            onClick={() => toggleSection('security')}
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center'>
                <FontAwesomeIcon
                  icon={faKey}
                  className='w-5 h-5 text-red-600'
                />
              </div>
              <div>
                <h2 className='text-xl font-semibold text-[var(--foreground)]'>
                  Security
                </h2>
                <p className='text-sm text-[var(--foreground)] opacity-70'>
                  Manage your account security settings
                </p>
              </div>
            </div>
            <FontAwesomeIcon
              icon={expandedSections.security ? faChevronDown : faChevronRight}
              className='w-5 h-5 text-[var(--foreground)] opacity-60'
            />
          </div>

          {expandedSections.security && (
            <div className='px-6 pb-6 space-y-4'>
              <div className='space-y-4'>
                <div className='flex items-center justify-between p-4 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'>
                  <div>
                    <h3 className='font-medium text-[var(--foreground)]'>
                      Change Password
                    </h3>
                    <p className='text-sm text-[var(--foreground)] opacity-60'>
                      Update your account password regularly
                    </p>
                  </div>
                  <button className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors'>
                    Change
                  </button>
                </div>

                <div className='flex items-center justify-between p-4 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'>
                  <div>
                    <h3 className='font-medium text-[var(--foreground)]'>
                      Two-Factor Authentication
                    </h3>
                    <p className='text-sm text-[var(--foreground)] opacity-60'>
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <button className='px-4 py-2 border border-[var(--primary)] text-[var(--primary)] rounded-lg hover:bg-[var(--primary)] hover:text-[var(--background)] transition-colors'>
                    Enable
                  </button>
                </div>

                <div className='flex items-center justify-between p-4 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'>
                  <div>
                    <h3 className='font-medium text-[var(--foreground)]'>
                      Login Alerts
                    </h3>
                    <p className='text-sm text-[var(--foreground)] opacity-60'>
                      Get notified of new login attempts
                    </p>
                  </div>
                  <div className='relative inline-flex h-6 w-11 items-center rounded-full bg-[var(--primary)]'>
                    <span className='inline-block h-4 w-4 transform rounded-full bg-white translate-x-6' />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Account Management Section */}
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm'>
          <div
            className='flex items-center justify-between p-6 cursor-pointer hover:bg-[var(--dashboard-color1)] hover:bg-opacity-20 transition-colors'
            onClick={() => toggleSection('account')}
          >
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center'>
                <FontAwesomeIcon
                  icon={faUser}
                  className='w-5 h-5 text-orange-600'
                />
              </div>
              <div>
                <h2 className='text-xl font-semibold text-[var(--foreground)]'>
                  Account Management
                </h2>
                <p className='text-sm text-[var(--foreground)] opacity-70'>
                  Manage your account data and settings
                </p>
              </div>
            </div>
            <FontAwesomeIcon
              icon={expandedSections.account ? faChevronDown : faChevronRight}
              className='w-5 h-5 text-[var(--foreground)] opacity-60'
            />
          </div>

          {expandedSections.account && (
            <div className='px-6 pb-6 space-y-4'>
              <div className='space-y-4'>
                <div className='flex items-center justify-between p-4 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'>
                  <div>
                    <h3 className='font-medium text-[var(--foreground)]'>
                      Export Your Data
                    </h3>
                    <p className='text-sm text-[var(--foreground)] opacity-60'>
                      Download a copy of all your data
                    </p>
                  </div>
                  <button
                    onClick={handleExportData}
                    className='px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2'
                  >
                    <FontAwesomeIcon icon={faDownload} className='w-4 h-4' />
                    Export
                  </button>
                </div>

                <div className='flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg'>
                  <div>
                    <h3 className='font-medium text-red-800'>Delete Account</h3>
                    <p className='text-sm text-red-600'>
                      Permanently delete your account and all data
                    </p>
                  </div>
                  <button
                    onClick={handleDeleteAccount}
                    className='px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2'
                  >
                    <FontAwesomeIcon icon={faTrashAlt} className='w-4 h-4' />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Save Settings Button */}
        <div className='flex justify-end'>
          <button
            onClick={handleSaveSettings}
            className='px-6 py-3 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2 font-medium'
          >
            <FontAwesomeIcon icon={faSave} className='w-4 h-4' />
            Save All Settings
          </button>
        </div>
      </div>
    </div>
  )
}
