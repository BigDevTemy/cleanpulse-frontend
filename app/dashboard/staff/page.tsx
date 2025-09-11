'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faUsers,
  faPlus,
  faEdit,
  faTrash,
  faUser,
  faPhone,
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons'

export default function StaffPage() {
  return (
    <div className='max-w-7xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Staff Management
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Manage your team members and their roles
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Total Staff
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>24</p>
            </div>
            <FontAwesomeIcon icon={faUsers} className='w-8 h-8 text-blue-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Active Staff
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>18</p>
            </div>
            <FontAwesomeIcon icon={faUser} className='w-8 h-8 text-green-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Drivers
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>12</p>
            </div>
            <FontAwesomeIcon
              icon={faUser}
              className='w-8 h-8 text-purple-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Support Staff
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>6</p>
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
            Staff Members
          </h2>
          <button className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'>
            <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
            Add Staff
          </button>
        </div>

        <div className='text-center py-12'>
          <FontAwesomeIcon
            icon={faUsers}
            className='w-16 h-16 text-gray-300 mb-4'
          />
          <h3 className='text-xl font-semibold text-[var(--foreground)] mb-2'>
            Staff Management
          </h3>
          <p className='text-[var(--foreground)] opacity-60 mb-6'>
            This is a placeholder for the Staff Management system. Here you can:
          </p>
          <ul className='text-left max-w-md mx-auto space-y-2 text-[var(--foreground)] opacity-70'>
            <li>• Add and manage staff members</li>
            <li>• Assign roles and permissions</li>
            <li>• Track staff performance</li>
            <li>• Manage driver assignments</li>
            <li>• Handle staff scheduling</li>
            <li>• Process payroll information</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
