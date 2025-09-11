'use client'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faRoute,
  faPlus,
  faEdit,
  faTrash,
  faMapMarkerAlt,
} from '@fortawesome/free-solid-svg-icons'

export default function RoutesPage() {
  return (
    <div className='max-w-7xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Route Management
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Manage delivery routes and optimize service areas
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-8'>
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Total Routes
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>12</p>
            </div>
            <FontAwesomeIcon icon={faRoute} className='w-8 h-8 text-blue-500' />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Active Routes
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>8</p>
            </div>
            <FontAwesomeIcon
              icon={faMapMarkerAlt}
              className='w-8 h-8 text-green-500'
            />
          </div>
        </div>

        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center justify-between'>
            <div>
              <p className='text-sm text-[var(--foreground)] opacity-70'>
                Coverage Areas
              </p>
              <p className='text-2xl font-bold text-[var(--foreground)]'>24</p>
            </div>
            <FontAwesomeIcon
              icon={faMapMarkerAlt}
              className='w-8 h-8 text-purple-500'
            />
          </div>
        </div>
      </div>

      <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-xl font-semibold text-[var(--foreground)]'>
            Routes
          </h2>
          <button className='px-4 py-2 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center gap-2'>
            <FontAwesomeIcon icon={faPlus} className='w-4 h-4' />
            Add Route
          </button>
        </div>

        <div className='text-center py-12'>
          <FontAwesomeIcon
            icon={faRoute}
            className='w-16 h-16 text-gray-300 mb-4'
          />
          <h3 className='text-xl font-semibold text-[var(--foreground)] mb-2'>
            Route Management
          </h3>
          <p className='text-[var(--foreground)] opacity-60 mb-6'>
            This is a placeholder for the Route Management system. Here you can:
          </p>
          <ul className='text-left max-w-md mx-auto space-y-2 text-[var(--foreground)] opacity-70'>
            <li>• Create and manage delivery routes</li>
            <li>• Optimize route efficiency</li>
            <li>• Assign drivers to specific routes</li>
            <li>• Track route performance metrics</li>
            <li>• Manage service area boundaries</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
