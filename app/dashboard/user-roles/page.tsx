'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faShieldAlt,
  faPlus,
  faEdit,
  faTrash,
  faUser,
  faUsers,
  faLink,
} from '@fortawesome/free-solid-svg-icons'

export default function UserRolesPage() {
  return (
    <div className='max-w-7xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          User Role Permissions
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Assign roles and manage permissions for individual users
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Users with Roles
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>156</p>
            </div>
            <FontAwesomeIcon icon={faUsers} className='w-8 h-8 text-blue-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Role Assignments
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>203</p>
            </div>
            <FontAwesomeIcon icon={faLink} className='w-8 h-8 text-green-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Custom Permissions
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>28</p>
            </div>
            <FontAwesomeIcon
              icon={faShieldAlt}
              className='w-8 h-8 text-purple-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Permission Changes
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>45</p>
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
            User Role Assignments
          </h2>
          <button className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'>
            <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
            Assign Role
          </button>
        </div>

        <div className='text-center py-12'>
          <FontAwesomeIcon
            icon={faShieldAlt}
            className='w-16 h-16 text-gray-300 mb-4'
          />
          <h3 className='text-xl font-semibold text-[var(--foreground)] mb-2'>
            User Role Permission Management
          </h3>
          <p className='text-[var(--foreground)] opacity-60 mb-6'>
            This is a placeholder for the User Role Permission system. Here you
            can:
          </p>
          <ul className='text-left max-w-md mx-auto space-y-2 text-[var(--foreground)] opacity-70'>
            <li>• Assign roles to individual users</li>
            <li>• Override role permissions for specific users</li>
            <li>• Manage custom permission sets</li>
            <li>• Track permission changes and audits</li>
            <li>• Handle role conflicts and resolutions</li>
            <li>• Bulk assign roles to multiple users</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
