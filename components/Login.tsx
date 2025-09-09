'use client'

import { useState } from 'react'
import Image from 'next/image'

interface LoginProps {
  logo?: string
  companyName?: string
}

export default function Login({ logo, companyName }: LoginProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please fill in all fields')
      return
    }
    // Simulate login
    console.log('Login attempt:', { email, password })
    setError('')
    // Here you would typically call an API
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-[var(--dashboard-color1)]'>
      <div className='max-w-md w-full space-y-8 p-8 bg-[var(--dashboard-color1)] border border-[var(--foreground)] rounded-lg shadow-lg'>
        <div className='text-center'>
          {logo && (
            <Image
              src={logo}
              alt='Logo'
              width={80}
              height={80}
              className='mx-auto mb-4'
            />
          )}
          {companyName && (
            <h1 className='text-2xl font-bold text-[var(--foreground)]'>
              {companyName}
            </h1>
          )}
          <h2 className='mt-6 text-center text-3xl font-extrabold text-[var(--foreground)]'>
            Sign in to your account
          </h2>
        </div>
        <form className='mt-8 space-y-6' onSubmit={handleSubmit}>
          <div className='rounded-md shadow-sm -space-y-px'>
            <div>
              <label htmlFor='email' className='sr-only'>
                Email or Phone
              </label>
              <input
                id='email'
                name='email'
                type='text'
                required
                className='appearance-none rounded-none relative block w-full px-3 py-2 border border-[var(--foreground)] placeholder-[var(--secondary)] text-[var(--foreground)] bg-[var(--background)] rounded-t-md focus:outline-none focus:ring-[var(--primary)] focus:border-[var(--primary)] focus:z-10 sm:text-sm'
                placeholder='Email or Phone'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor='password' className='sr-only'>
                Password
              </label>
              <input
                id='password'
                name='password'
                type='password'
                required
                className='appearance-none rounded-none relative block w-full px-3 py-2 border border-[var(--foreground)] placeholder-[var(--secondary)] text-[var(--foreground)] bg-[var(--background)] rounded-b-md focus:outline-none focus:ring-[var(--primary)] focus:border-[var(--primary)] focus:z-10 sm:text-sm'
                placeholder='Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div className='text-red-500 text-sm text-center'>{error}</div>
          )}

          <div>
            <button
              type='submit'
              className='group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[var(--primary)] hover:bg-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--primary)]'
            >
              Sign in
            </button>
          </div>

          <div className='text-center'>
            <a
              href='#'
              className='font-medium text-[var(--primary)] hover:text-[var(--accent)]'
            >
              Forgot your password?
            </a>
          </div>
        </form>
      </div>
    </div>
  )
}
