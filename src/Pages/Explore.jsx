import React from 'react'
import CheckItem from '../Component/CheckItem'
import PaymentItem from '../Component/PaymentItem'

const Explore = () => {
  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4">
        <CheckItem className="w-full lg:w-[70%]" />
        <PaymentItem className="w-full lg:w-[30%]" />
      </div>
    </>
  )
}

export default Explore