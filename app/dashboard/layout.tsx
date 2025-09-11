'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faTachometerAlt,
  faShoppingCart,
  faHistory,
  faUser,
  faCog,
  faHeadset,
  faSignOutAlt,
  faPlus,
  faClock,
  faCheckCircle,
  faTruck,
  faStar,
  faCalendarAlt,
  faMapMarkerAlt,
  faCreditCard,
  faBell,
  faChevronDown,
  faChevronRight,
  faRoute,
  faUsers,
  faUserFriends,
  faCrown,
  faShieldAlt,
  faKey,
  faUserShield,
} from '@fortawesome/free-solid-svg-icons'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [expandedSections, setExpandedSections] = useState({
    orders: true,
    account: false,
    support: false,
    admin: false,
    routes: false,
    staff: false,
    users: false,
    subscriptions: false,
    roles: false,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  return (
    <div
      className='min-h-screen flex'
      style={{
        background:
          'linear-gradient(30deg, var(--dashboard-color1) 65%, var(--dashboard-color2) 88%)',
      }}
    >
      {/* Sidebar */}
      <aside className='w-64 h-screen bg-[var(--dashboard-color1)] shadow-lg fixed overflow-y-auto'>
        <div className='p-6'>
          <div className='flex items-center gap-3 mb-8'>
            <Image src='/next.svg' alt='CleanPulse' width={32} height={32} />
            <h1 className='text-lg font-bold text-[var(--foreground)]'>
              CleanPulse
            </h1>
          </div>

          <nav className='space-y-1'>
            {/* Dashboard */}
            <Link
              href='/dashboard'
              className='flex items-center gap-2 px-3 py-2 text-sm text-[var(--foreground)] bg-[var(--primary)] bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-colors'
            >
              <FontAwesomeIcon icon={faTachometerAlt} className='w-4 h-4' />
              Dashboard
            </Link>

            {/* Orders Section */}
            <div>
              <button
                onClick={() => toggleSection('orders')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faShoppingCart} className='w-4 h-4' />
                  Orders
                </div>
                <FontAwesomeIcon
                  icon={
                    expandedSections.orders ? faChevronDown : faChevronRight
                  }
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.orders && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/orders/new'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
                    New Order
                  </Link>

                  <Link
                    href='/dashboard/orders'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faHistory} className='w-4 h-4' />
                    Order History
                  </Link>
                </div>
              )}
            </div>

            {/* Account Section */}
            <div>
              <button
                onClick={() => toggleSection('account')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faUser} className='w-4 h-4' />
                  Account
                </div>
                <FontAwesomeIcon
                  icon={
                    expandedSections.account ? faChevronDown : faChevronRight
                  }
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.account && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/profile'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faUser} className='w-4 h-4' />
                    Profile
                  </Link>

                  <Link
                    href='/dashboard/settings'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faCog} className='w-4 h-4' />
                    Settings
                  </Link>
                </div>
              )}
            </div>

            {/* Support Section */}
            <div>
              <button
                onClick={() => toggleSection('support')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faHeadset} className='w-4 h-4' />
                  Support
                </div>
                <FontAwesomeIcon
                  icon={
                    expandedSections.support ? faChevronDown : faChevronRight
                  }
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.support && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/support'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faHeadset} className='w-4 h-4' />
                    Help Center
                  </Link>

                  <Link
                    href='/dashboard/contact'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faHeadset} className='w-4 h-4' />
                    Contact Us
                  </Link>
                </div>
              )}
            </div>

            {/* Route Management Section */}
            <div>
              <button
                onClick={() => toggleSection('routes')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faRoute} className='w-4 h-4' />
                  Route Mgt
                </div>
                <FontAwesomeIcon
                  icon={
                    expandedSections.routes ? faChevronDown : faChevronRight
                  }
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.routes && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/routes'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faRoute} className='w-4 h-4' />
                    Routes
                  </Link>
                </div>
              )}
            </div>

            {/* Staff Management Section */}
            <div>
              <button
                onClick={() => toggleSection('staff')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faUsers} className='w-4 h-4' />
                  Staff Mgt
                </div>
                <FontAwesomeIcon
                  icon={expandedSections.staff ? faChevronDown : faChevronRight}
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.staff && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/staff'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faUsers} className='w-4 h-4' />
                    Staff
                  </Link>
                </div>
              )}
            </div>

            {/* User Management Section */}
            <div>
              <button
                onClick={() => toggleSection('users')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faUserFriends} className='w-4 h-4' />
                  User Mgt
                </div>
                <FontAwesomeIcon
                  icon={expandedSections.users ? faChevronDown : faChevronRight}
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.users && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/users'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faUserFriends} className='w-4 h-4' />
                    Users
                  </Link>
                </div>
              )}
            </div>

            {/* Subscription Management Section */}
            <div>
              <button
                onClick={() => toggleSection('subscriptions')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faCrown} className='w-4 h-4' />
                  Sub Mgt
                </div>
                <FontAwesomeIcon
                  icon={
                    expandedSections.subscriptions
                      ? faChevronDown
                      : faChevronRight
                  }
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.subscriptions && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/subscriptions'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faCrown} className='w-4 h-4' />
                    Subscribed Users
                  </Link>
                </div>
              )}
            </div>

            {/* Role/Permission Management Section */}
            <div>
              <button
                onClick={() => toggleSection('roles')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faShieldAlt} className='w-4 h-4' />
                  Roles & Perms
                </div>
                <FontAwesomeIcon
                  icon={expandedSections.roles ? faChevronDown : faChevronRight}
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.roles && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/roles'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faUserShield} className='w-4 h-4' />
                    Roles
                  </Link>

                  <Link
                    href='/dashboard/permissions'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faKey} className='w-4 h-4' />
                    Permissions
                  </Link>

                  <Link
                    href='/dashboard/user-roles'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faShieldAlt} className='w-4 h-4' />
                    User Role Permission
                  </Link>
                </div>
              )}
            </div>

            {/* Admin Section */}
            <div>
              <button
                onClick={() => toggleSection('admin')}
                className='flex items-center justify-between w-full px-3 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-2'>
                  <FontAwesomeIcon icon={faCog} className='w-4 h-4' />
                  Admin
                </div>
                <FontAwesomeIcon
                  icon={expandedSections.admin ? faChevronDown : faChevronRight}
                  className='w-3 h-3'
                />
              </button>

              {expandedSections.admin && (
                <div className='ml-6 space-y-1 mt-1'>
                  <Link
                    href='/dashboard/admin/zipcodes'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon
                      icon={faMapMarkerAlt}
                      className='w-4 h-4'
                    />
                    Zipcode Management
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>

        <div className='absolute bottom-0 w-64 p-6'>
          <button className='flex items-center gap-2 px-3 py-2 text-sm text-[var(--foreground)] hover:bg-red-100 hover:bg-opacity-20 rounded-lg transition-colors w-full'>
            <FontAwesomeIcon icon={faSignOutAlt} className='w-4 h-4' />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className='flex-1 p-8 ml-64'>{children}</main>
    </div>
  )
}
