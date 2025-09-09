'use client'
import Image from 'next/image'
import Link from 'next/link'
import { use, useState } from 'react'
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
} from '@fortawesome/free-solid-svg-icons'

export default function Dashboard() {
  const [expandedSections, setExpandedSections] = useState({
    orders: true,
    account: false,
    support: false,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  // Dummy data for the dashboard
  const stats = [
    {
      title: 'Active Orders',
      value: '3',
      icon: faShoppingCart,
      color: 'text-blue-500',
    },
    {
      title: 'Total Spent',
      value: '$247.50',
      icon: faCreditCard,
      color: 'text-green-500',
    },
    {
      title: 'Completed Orders',
      value: '24',
      icon: faCheckCircle,
      color: 'text-purple-500',
    },
    {
      title: 'Loyalty Points',
      value: '1,250',
      icon: faStar,
      color: 'text-yellow-500',
    },
  ]

  const recentOrders = [
    {
      id: 'ORD-2024-001',
      service: 'Wash & Fold',
      status: 'In Progress',
      date: '2024-01-15',
      amount: '$25.00',
      statusColor: 'bg-blue-100 text-blue-800',
    },
    {
      id: 'ORD-2024-002',
      service: 'Dry Cleaning',
      status: 'Ready for Pickup',
      date: '2024-01-14',
      amount: '$45.00',
      statusColor: 'bg-green-100 text-green-800',
    },
    {
      id: 'ORD-2024-003',
      service: 'Express Service',
      status: 'Delivered',
      date: '2024-01-13',
      amount: '$30.00',
      statusColor: 'bg-gray-100 text-gray-800',
    },
  ]

  const upcomingPickups = [
    {
      date: '2024-01-16',
      time: '10:00 AM',
      address: '123 Main St, Apt 4B',
      items: '5 shirts, 3 pants',
    },
    {
      date: '2024-01-18',
      time: '2:00 PM',
      address: '123 Main St, Apt 4B',
      items: '2 suits, 1 dress',
    },
  ]

  return (
    <div
      className='min-h-screen flex'
      style={{
        background:
          'linear-gradient(60deg, var(--dashboard-color1) 57%, var(--dashboard-color2) 62%)',
      }}
    >
      {/* Sidebar */}
      <aside className='w-64 bg-[var(--dashboard-sidebar)] shadow-lg'>
        <div className='p-6'>
          <div className='flex items-center gap-3 mb-8'>
            <Image src='/next.svg' alt='CleanPulse' width={32} height={32} />
            <h1 className='text-xl font-bold text-[var(--foreground)]'>
              CleanPulse
            </h1>
          </div>

          <nav className='space-y-1'>
            {/* Dashboard */}
            <Link
              href='/dashboard'
              className='flex items-center gap-3 px-4 py-3 text-[var(--foreground)] bg-[var(--primary)] bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-colors'
            >
              <FontAwesomeIcon icon={faTachometerAlt} className='w-5 h-5' />
              Dashboard
            </Link>

            {/* Orders Section */}
            <div>
              <button
                onClick={() => toggleSection('orders')}
                className='flex items-center justify-between w-full px-4 py-3 text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-3'>
                  <FontAwesomeIcon icon={faShoppingCart} className='w-5 h-5' />
                  Orders
                </div>
                <FontAwesomeIcon
                  icon={
                    expandedSections.orders ? faChevronDown : faChevronRight
                  }
                  className='w-4 h-4'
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
                className='flex items-center justify-between w-full px-4 py-3 text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-3'>
                  <FontAwesomeIcon icon={faUser} className='w-5 h-5' />
                  Account
                </div>
                <FontAwesomeIcon
                  icon={
                    expandedSections.account ? faChevronDown : faChevronRight
                  }
                  className='w-4 h-4'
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
                className='flex items-center justify-between w-full px-4 py-3 text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
              >
                <div className='flex items-center gap-3'>
                  <FontAwesomeIcon icon={faHeadset} className='w-5 h-5' />
                  Support
                </div>
                <FontAwesomeIcon
                  icon={
                    expandedSections.support ? faChevronDown : faChevronRight
                  }
                  className='w-4 h-4'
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
                    href='/dashboard/support/contact'
                    className='flex items-center gap-3 px-4 py-2 text-sm text-[var(--foreground)] hover:bg-[var(--primary)] hover:bg-opacity-10 rounded-lg transition-colors'
                  >
                    <FontAwesomeIcon icon={faHeadset} className='w-4 h-4' />
                    Contact Us
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>

        <div className='absolute bottom-0 w-64 p-6'>
          <button className='flex items-center gap-3 px-4 py-3 text-[var(--foreground)] hover:bg-red-100 hover:bg-opacity-20 rounded-lg transition-colors w-full'>
            <FontAwesomeIcon icon={faSignOutAlt} className='w-5 h-5' />
            Logout
          </button>
        </div>
      </aside>
      {/* Main Content */}
      <main className='flex-1 p-8'>
        {/* Header */}
        <div className='flex justify-between items-center mb-8'>
          <div>
            <h1 className='text-3xl font-bold text-[var(--foreground)]'>
              Welcome back, John!
            </h1>
            <p className='text-[var(--foreground)] opacity-70'>
              Here's what's happening with your laundry today.
            </p>
          </div>
          <div className='flex items-center gap-4'>
            <button className='relative p-2 bg-[var(--secondary)] rounded-full hover:bg-[var(--primary)] hover:bg-opacity-10 transition-colors'>
              <FontAwesomeIcon
                icon={faBell}
                className='w-5 h-5 text-[var(--foreground)]'
              />
              <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                2
              </span>
            </button>
            <div className='w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center'>
              <FontAwesomeIcon
                icon={faUser}
                className='w-5 h-5 text-[var(--background)]'
              />
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
          {stats.map((stat, index) => (
            <div
              key={index}
              className='bg-[var(--dasboard-color3)] p-6 rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm hover:shadow-md transition-shadow'
            >
              <div className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-[var(--foreground)] opacity-70'>
                    {stat.title}
                  </p>
                  <p className='text-2xl font-bold text-[var(--foreground)]'>
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`p-3 rounded-full bg-[var(--secondary)] bg-opacity-50`}
                >
                  <FontAwesomeIcon
                    icon={stat.icon}
                    className={`w-6 h-6 ${stat.color}`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
          {/* Recent Orders */}
          <div className='lg:col-span-2'>
            <div className='bg-[var(--dashboard-color3)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
              <div className='flex justify-between items-center mb-6'>
                <h2 className='text-xl font-semibold text-[var(--foreground)]'>
                  Recent Orders
                </h2>
                <Link
                  href='/dashboard/orders'
                  className='text-[var(--primary)] hover:text-[var(--accent)] transition-colors'
                >
                  View All
                </Link>
              </div>

              <div className='space-y-4'>
                {recentOrders.map((order) => (
                  <div
                    key={order.id}
                    className='flex items-center justify-between p-4 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'
                  >
                    <div className='flex items-center gap-4'>
                      <div className='w-10 h-10 bg-[var(--primary)] rounded-full flex items-center justify-center'>
                        <FontAwesomeIcon
                          icon={faShoppingCart}
                          className='w-5 h-5 text-[var(--background)]'
                        />
                      </div>
                      <div>
                        <p className='font-semibold text-[var(--foreground)]'>
                          {order.service}
                        </p>
                        <p className='text-sm text-[var(--foreground)] opacity-70'>
                          Order #{order.id}
                        </p>
                      </div>
                    </div>
                    <div className='text-right'>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}`}
                      >
                        {order.status}
                      </span>
                      <p className='text-sm text-[var(--foreground)] opacity-70 mt-1'>
                        {order.amount}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions & Upcoming */}
          <div className='space-y-6'>
            {/* Quick Actions */}
            <div className='bg-[var(--dashboard-color3)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
              <h3 className='text-lg font-semibold text-[var(--foreground)] mb-4'>
                Quick Actions
              </h3>
              <div className='space-y-3'>
                <Link
                  href='/dashboard/orders/new'
                  className='flex items-center gap-3 w-full p-3 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors'
                >
                  <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
                  Place New Order
                </Link>
                <Link
                  href='/dashboard/orders'
                  className='flex items-center gap-3 w-full p-3 border border-[var(--primary)] text-[var(--primary)] rounded-lg hover:bg-[var(--primary)] hover:text-[var(--background)] transition-colors'
                >
                  <FontAwesomeIcon icon={faHistory} className='w-4 h-4' />
                  View Order History
                </Link>
              </div>
            </div>

            {/* Upcoming Pickups */}
            <div className='bg-[var(--dashboard-color3)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
              <h3 className='text-lg font-semibold text-[var(--foreground)] mb-4'>
                Upcoming Pickups
              </h3>
              <div className='space-y-4'>
                {upcomingPickups.map((pickup, index) => (
                  <div
                    key={index}
                    className='flex items-start gap-3 p-3 bg-[var(--dashboard-color1)] bg-opacity-30 rounded-lg'
                  >
                    <FontAwesomeIcon
                      icon={faCalendarAlt}
                      className='w-5 h-5 text-[var(--primary)] mt-0.5'
                    />
                    <div className='flex-1'>
                      <p className='font-medium text-[var(--foreground)]'>
                        {pickup.date} at {pickup.time}
                      </p>
                      <p className='text-sm text-[var(--foreground)] opacity-70 flex items-center gap-1'>
                        <FontAwesomeIcon
                          icon={faMapMarkerAlt}
                          className='w-3 h-3'
                        />
                        {pickup.address}
                      </p>
                      <p className='text-sm text-[var(--foreground)] opacity-70'>
                        {pickup.items}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Loyalty Status */}
            <div className='bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-xl p-6 text-white'>
              <h3 className='text-lg font-semibold mb-2'>Loyalty Status</h3>
              <div className='flex items-center justify-between mb-3'>
                <span className='text-sm'>Gold Member</span>
                <span className='text-sm'>1,250 / 2,000 pts</span>
              </div>
              <div className='w-full bg-white bg-opacity-20 rounded-full h-2 mb-2'>
                <div
                  className='bg-white h-2 rounded-full'
                  style={{ width: '62.5%' }}
                ></div>
              </div>
              <p className='text-sm opacity-90'>
                750 points to Platinum status!
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
