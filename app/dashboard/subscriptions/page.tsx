'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faCrown,
  faPlus,
  faEdit,
  faTrash,
  faUser,
  faStar,
  faChartLine,
} from '@fortawesome/free-solid-svg-icons'

export default function SubscriptionsPage() {
  return (
    <div className='max-w-7xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Subscription Management
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Manage user subscriptions and premium plans
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Total Subscribers
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>
                1,024
              </p>
            </div>
            <FontAwesomeIcon icon={faCrown} className='w-8 h-8 text-blue-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Active Plans
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>3</p>
            </div>
            <FontAwesomeIcon icon={faStar} className='w-8 h-8 text-green-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Monthly Revenue
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>
                ₦2.4M
              </p>
            </div>
            <FontAwesomeIcon
              icon={faChartLine}
              className='w-8 h-8 text-purple-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Churn Rate
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>
                3.2%
              </p>
            </div>
            <FontAwesomeIcon
              icon={faUser}
              className='w-8 h-8 text-orange-500'
            />
          </div>
        </div>
      </div>

      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-xl font-semibold text-[var(--foreground)]'>
            Subscribed Users
          </h2>
          <button className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'>
            <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
            Create Plan
          </button>
        </div>

        <div className='text-center py-12'>
          <FontAwesomeIcon
            icon={faCrown}
            className='w-16 h-16 text-gray-300 mb-4'
          />
          <h3 className='text-xl font-semibold text-[var(--foreground)] mb-2'>
            Subscription Management
          </h3>
          <p className='text-[var(--foreground)] opacity-60 mb-6'>
            This is a placeholder for the Subscription Management system. Here
            you can:
          </p>
          <ul className='text-left max-w-md mx-auto space-y-2 text-[var(--foreground)] opacity-70'>
            <li>• View all subscribed users</li>
            <li>• Manage subscription plans and pricing</li>
            <li>• Track subscription renewals</li>
            <li>• Handle billing and payments</li>
            <li>• Monitor subscription analytics</li>
            <li>• Process refunds and cancellations</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
