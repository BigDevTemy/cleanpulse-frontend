'use client'

import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faEye,
  faTruck,
  faCheckCircle,
  faClock,
  faMapMarkerAlt,
  faSearch,
  faFilter,
} from '@fortawesome/free-solid-svg-icons'

interface Order {
  id: string
  service: string
  serviceName: string
  items: any[]
  pickup: { date: string; time: string }
  delivery: { date: string; time: string }
  instructions: string
  photos: any[]
  contact: { name: string; phone: string; email: string }
  address: string
  payment: string
  total: number
  status: string
  createdAt: string
  updatedAt: string
  driver?: {
    id: string
    name: string
    phone: string
    vehicle: string
    rating: number
    location: { lat: number; lng: number }
  }
}

const orderStatuses = {
  pending: {
    label: 'Pending',
    color: 'bg-yellow-100 text-yellow-800',
    icon: faClock,
  },
  confirmed: {
    label: 'Confirmed',
    color: 'bg-blue-100 text-blue-800',
    icon: faCheckCircle,
  },
  picked_up: {
    label: 'Picked Up',
    color: 'bg-purple-100 text-purple-800',
    icon: faTruck,
  },
  in_transit: {
    label: 'In Transit',
    color: 'bg-indigo-100 text-indigo-800',
    icon: faTruck,
  },
  delivered: {
    label: 'Delivered',
    color: 'bg-green-100 text-green-800',
    icon: faCheckCircle,
  },
  cancelled: {
    label: 'Cancelled',
    color: 'bg-red-100 text-red-800',
    icon: faClock,
  },
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  useEffect(() => {
    // Load orders from localStorage
    const storedOrders = JSON.parse(
      localStorage.getItem('cleanpulse_orders') || '[]'
    )
    setOrders(storedOrders)
  }, [])

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.serviceName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusInfo = (status: string) => {
    return (
      orderStatuses[status as keyof typeof orderStatuses] ||
      orderStatuses.pending
    )
  }

  if (selectedOrder) {
    return (
      <OrderTrackingPage
        order={selectedOrder}
        onBack={() => setSelectedOrder(null)}
      />
    )
  }

  return (
    <div className='max-w-6xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Order History
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Track and manage all your laundry orders
        </p>
      </div>

      {/* Search and Filter */}
      <div className='mb-6 flex flex-col sm:flex-row gap-4'>
        <div className='relative flex-1'>
          <FontAwesomeIcon
            icon={faSearch}
            className='absolute left-3 top-3 text-gray-400'
          />
          <input
            type='text'
            placeholder='Search orders by ID or service...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full pl-10 pr-4 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
          />
        </div>
        <div className='relative'>
          <FontAwesomeIcon
            icon={faFilter}
            className='absolute left-3 top-3 text-gray-400'
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className='pl-10 pr-4 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
          >
            <option value='all'>All Status</option>
            <option value='pending'>Pending</option>
            <option value='confirmed'>Confirmed</option>
            <option value='picked_up'>Picked Up</option>
            <option value='in_transit'>In Transit</option>
            <option value='delivered'>Delivered</option>
            <option value='cancelled'>Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className='space-y-4'>
        {filteredOrders.length === 0 ? (
          <div className='text-center py-12'>
            <FontAwesomeIcon
              icon={faTruck}
              className='w-16 h-16 text-gray-300 mb-4'
            />
            <h3 className='text-xl font-semibold text-[var(--foreground)] mb-2'>
              No orders found
            </h3>
            <p className='text-[var(--foreground)] opacity-60'>
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const statusInfo = getStatusInfo(order.status)
            return (
              <div
                key={order.id}
                className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6 hover:shadow-md transition-shadow'
              >
                <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-4'>
                  <div className='flex-1'>
                    <div className='flex items-center gap-3 mb-2'>
                      <h3 className='text-lg font-semibold text-[var(--foreground)]'>
                        Order #{order.id}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}
                      >
                        <FontAwesomeIcon
                          icon={statusInfo.icon}
                          className='w-3 h-3 mr-1'
                        />
                        {statusInfo.label}
                      </span>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-[var(--foreground)] opacity-70'>
                      <div>
                        <span className='font-medium'>Service:</span>{' '}
                        {order.serviceName}
                      </div>
                      <div>
                        <span className='font-medium'>Items:</span>{' '}
                        {order.items.length} items
                      </div>
                      <div>
                        <span className='font-medium'>Pickup:</span>{' '}
                        {order.pickup.date}
                      </div>
                      <div>
                        <span className='font-medium'>Total:</span> $
                        {order.total.toFixed(2)}
                      </div>
                    </div>
                    <div className='mt-2 text-sm text-[var(--foreground)] opacity-60'>
                      <FontAwesomeIcon
                        icon={faMapMarkerAlt}
                        className='w-4 h-4 mr-1'
                      />
                      {order.address}
                    </div>
                  </div>
                  <div className='flex gap-2'>
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'
                    >
                      <FontAwesomeIcon icon={faEye} className='w-4 h-4' />
                      Track Order
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

// Order Tracking Page Component
function OrderTrackingPage({
  order,
  onBack,
}: {
  order: Order
  onBack: () => void
}) {
  const [currentStatus, setCurrentStatus] = useState(order.status)

  const statusStages = [
    {
      key: 'pending',
      label: 'Order Placed',
      description: 'Your order has been received and is being processed',
    },
    {
      key: 'confirmed',
      label: 'Order Confirmed',
      description: 'Your order has been confirmed and scheduled for pickup',
    },
    {
      key: 'picked_up',
      label: 'Picked Up',
      description: 'Your laundry has been collected from the pickup location',
    },
    {
      key: 'in_transit',
      label: 'In Transit',
      description: 'Your laundry is being transported to the cleaning facility',
    },
    {
      key: 'delivered',
      label: 'Delivered',
      description: 'Your clean laundry has been delivered successfully',
    },
  ]

  const getCurrentStageIndex = () => {
    return statusStages.findIndex((stage) => stage.key === currentStatus)
  }

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='mb-6'>
        <button
          onClick={onBack}
          className='text-[var(--primary)] hover:text-[var(--accent)] transition-colors mb-4'
        >
          ← Back to Orders
        </button>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Order Tracking
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>Order #{order.id}</p>
      </div>

      {/* Order Progress */}
      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6 mb-6'>
        <h2 className='text-xl font-semibold text-[var(--foreground)] mb-6'>
          Order Progress
        </h2>
        <div className='space-y-4'>
          {statusStages.map((stage, index) => {
            const isCompleted = index <= getCurrentStageIndex()
            const isCurrent = index === getCurrentStageIndex()
            return (
              <div key={stage.key} className='flex items-start gap-4'>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isCompleted
                      ? 'bg-green-100 text-green-600'
                      : isCurrent
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  <FontAwesomeIcon icon={faCheckCircle} className='w-5 h-5' />
                </div>
                <div className='flex-1'>
                  <h3
                    className={`font-medium ${
                      isCompleted
                        ? 'text-green-600'
                        : isCurrent
                        ? 'text-blue-600'
                        : 'text-gray-400'
                    }`}
                  >
                    {stage.label}
                  </h3>
                  <p className='text-sm text-[var(--foreground)] opacity-60 mt-1'>
                    {stage.description}
                  </p>
                  {isCurrent && (
                    <div className='mt-2'>
                      <div className='w-full bg-gray-200 rounded-full h-2'>
                        <div className='bg-blue-600 h-2 rounded-full w-3/4 animate-pulse'></div>
                      </div>
                      <p className='text-xs text-blue-600 mt-1'>
                        In progress...
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Driver Information */}
      {(currentStatus === 'picked_up' || currentStatus === 'in_transit') && (
        <DriverTracking order={order} />
      )}

      {/* Order Details */}
      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
        <h2 className='text-xl font-semibold text-[var(--foreground)] mb-6'>
          Order Details
        </h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div>
            <h3 className='font-medium text-[var(--foreground)] mb-3'>
              Service Information
            </h3>
            <div className='space-y-2 text-sm'>
              <p>
                <span className='font-medium'>Service:</span>{' '}
                {order.serviceName}
              </p>
              <p>
                <span className='font-medium'>Items:</span> {order.items.length}{' '}
                items
              </p>
              <p>
                <span className='font-medium'>Total:</span> $
                {order.total.toFixed(2)}
              </p>
            </div>
          </div>
          <div>
            <h3 className='font-medium text-[var(--foreground)] mb-3'>
              Schedule
            </h3>
            <div className='space-y-2 text-sm'>
              <p>
                <span className='font-medium'>Pickup:</span> {order.pickup.date}{' '}
                at {order.pickup.time}
              </p>
              <p>
                <span className='font-medium'>Delivery:</span>{' '}
                {order.delivery.date} at {order.delivery.time}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Driver Tracking Component
function DriverTracking({ order }: { order: Order }) {
  const [driverLocation, setDriverLocation] = useState({
    lat: 6.5244,
    lng: 3.3792,
  })

  // Mock driver data
  const mockDriver = {
    id: 'DRV001',
    name: 'John Adebayo',
    phone: '+234 801 234 5678',
    vehicle: 'Toyota Corolla (Blue)',
    rating: 4.8,
    photo: 'https://via.placeholder.com/80x80?text=Driver',
  }

  // Simulate real-time location updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate movement towards destination
      setDriverLocation((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }))
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [])

  return (
    <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6 mb-6'>
      <h2 className='text-xl font-semibold text-[var(--foreground)] mb-6'>
        Driver Information
      </h2>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* Driver Info */}
        <div>
          <div className='flex items-center gap-4 mb-4'>
            <img
              src={mockDriver.photo}
              alt={mockDriver.name}
              className='w-16 h-16 rounded-full object-cover'
            />
            <div>
              <h3 className='font-semibold text-[var(--foreground)]'>
                {mockDriver.name}
              </h3>
              <div className='flex items-center gap-2 text-sm text-[var(--foreground)] opacity-70'>
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className='w-4 h-4 text-green-500'
                />
                <span>{mockDriver.rating} ★</span>
              </div>
            </div>
          </div>
          <div className='space-y-2 text-sm'>
            <p>
              <span className='font-medium'>Phone:</span> {mockDriver.phone}
            </p>
            <p>
              <span className='font-medium'>Vehicle:</span> {mockDriver.vehicle}
            </p>
            <p>
              <span className='font-medium'>Status:</span>{' '}
              <span className='text-green-600'>On the way</span>
            </p>
          </div>
        </div>

        {/* Live Map */}
        <div>
          <h3 className='font-medium text-[var(--foreground)] mb-3'>
            Live Location
          </h3>
          <div className='h-48 rounded-lg overflow-hidden border border-[var(--foreground)] border-opacity-30'>
            <iframe
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${
                driverLocation.lng - 0.01
              },${driverLocation.lat - 0.01},${driverLocation.lng + 0.01},${
                driverLocation.lat + 0.01
              }&layer=mapnik&marker=${driverLocation.lat},${
                driverLocation.lng
              }`}
              width='100%'
              height='100%'
              style={{ border: 0 }}
              title='Driver Location'
            ></iframe>
          </div>
          <p className='text-xs text-[var(--foreground)] opacity-60 mt-2'>
            Location updates every 5 seconds
          </p>
        </div>
      </div>
    </div>
  )
}
