'use client'

import React from 'react'

type Props = {
  error: Error & { digest?: string }
  reset: () => void
}

const Error = ({ error, reset }: Props) => {
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <h2 className="text-2xl font-bold mb-4">Something went wrong!</h2>
      <p className="text-gray-600 mb-4">{error.message}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Try again
      </button>
    </div>
  )
}

export default Error