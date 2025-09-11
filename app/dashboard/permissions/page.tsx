'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faKey,
  faPlus,
  faEdit,
  faTrash,
  faShieldAlt,
  faLock,
  faUnlock,
} from '@fortawesome/free-solid-svg-icons'

export default function PermissionsPage() {
  return (
    <div className='max-w-7xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Permissions Management
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Define and manage system permissions and access controls
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Total Permissions
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>45</p>
            </div>
            <FontAwesomeIcon icon={faKey} className='w-8 h-8 text-blue-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Active Permissions
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>42</p>
            </div>
            <FontAwesomeIcon
              icon={faUnlock}
              className='w-8 h-8 text-green-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                System Modules
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>12</p>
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
                Restricted Actions
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>8</p>
            </div>
            <FontAwesomeIcon
              icon={faLock}
              className='w-8 h-8 text-orange-500'
            />
          </div>
        </div>
      </div>

      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-xl font-semibold text-[var(--foreground)]'>
            Permissions
          </h2>
          <button className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'>
            <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
            Add Permission
          </button>
        </div>

        <div className='text-center py-12'>
          <FontAwesomeIcon
            icon={faKey}
            className='w-16 h-16 text-gray-300 mb-4'
          />
          <h3 className='text-xl font-semibold text-[var(--foreground)] mb-2'>
            Permission Management
          </h3>
          <p className='text-[var(--foreground)] opacity-60 mb-6'>
            This is a placeholder for the Permission Management system. Here you
            can:
          </p>
          <ul className='text-left max-w-md mx-auto space-y-2 text-[var(--foreground)] opacity-70'>
            <li>• Define granular permissions</li>
            <li>• Control access to system features</li>
            <li>• Manage permission hierarchies</li>
            <li>• Assign permissions to roles</li>
            <li>• Audit permission usage</li>
            <li>• Handle permission conflicts</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
