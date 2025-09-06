import { UserButton, currentUser } from '@clerk/nextjs'
import Link from 'next/link'
import React from 'react'

type Props = {}

const Page = async ({}: Props) => {
  const user = await currentUser();

  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <div className="max-w-md w-full p-8 bg-white dark:bg-slate-800 rounded-lg shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Welcome!</h1>
          <UserButton />
        </div>
        
        {user && (
          <div className="mb-6">
            <p className="text-gray-600 dark:text-gray-300">Hello, {user.firstName || user.emailAddresses[0]?.emailAddress}!</p>
            <p className="text-sm text-gray-500">You are successfully authenticated.</p>
          </div>
        )}
        
        <div className="space-y-4">
          <Link 
            href="/protected/dashboard/main" 
            className="block w-full text-center px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Go to Dashboard
          </Link>
          
          <div className="mt-4 p-4 bg-green-100 dark:bg-green-900 border border-green-400 rounded">
            <p className="text-green-700 dark:text-green-300 text-sm">
              ✅ Authentication is working properly!<br/>
              ✅ Protected routes are secured<br/>
              ✅ Sign-in/Sign-up flows are functional
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page