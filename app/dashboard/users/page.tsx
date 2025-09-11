'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUserFriends,
  faPlus,
  faEdit,
  faTrash,
  faUser,
  faCrown,
  faClock,
} from '@fortawesome/free-solid-svg-icons'

export default function UsersPage() {
  return (
    <div className='max-w-7xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          User Management
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Manage customer accounts and user data
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Total Users
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>
                1,247
              </p>
            </div>
            <FontAwesomeIcon
              icon={faUserFriends}
              className='w-8 h-8 text-blue-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Active Users
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>892</p>
            </div>
            <FontAwesomeIcon icon={faUser} className='w-8 h-8 text-green-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Premium Users
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>156</p>
            </div>
            <FontAwesomeIcon
              icon={faCrown}
              className='w-8 h-8 text-purple-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                New This Month
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>89</p>
            </div>
            <FontAwesomeIcon
              icon={faClock}
              className='w-8 h-8 text-orange-500'
            />
          </div>
        </div>
      </div>

      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-xl font-semibold text-[var(--foreground)]'>
            Users
          </h2>
          <button className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'>
            <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
            Add User
          </button>
        </div>

        <div className='text-center py-12'>
          <FontAwesomeIcon
            icon={faUserFriends}
            className='w-16 h-16 text-gray-300 mb-4'
          />
          <h3 className='text-xl font-semibold text-[var(--foreground)] mb-2'>
            User Management
          </h3>
          <p className='text-[var(--foreground)] opacity-60 mb-6'>
            This is a placeholder for the User Management system. Here you can:
          </p>
          <ul className='text-left max-w-md mx-auto space-y-2 text-[var(--foreground)] opacity-70'>
            <li>• View and manage all user accounts</li>
            <li>• Track user registration and activity</li>
            <li>• Manage user subscriptions and plans</li>
            <li>• Handle user support tickets</li>
            <li>• Monitor user engagement metrics</li>
            <li>• Process user data requests</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
