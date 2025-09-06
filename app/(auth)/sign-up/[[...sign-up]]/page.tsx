import { SignUp } from '@clerk/nextjs'
import React from 'react'

type Props = {}

const Page = (props: Props) => {
  return (
  <div className="h-screen flex justify-center items-center">
    <SignUp />
  </div>
)
}

export default Page
