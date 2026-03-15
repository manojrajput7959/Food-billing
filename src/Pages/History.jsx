import React from 'react'

const History = () => {

  const time = new Date().toLocaleString();
  const Ord = Date.now()

  return (
    <>
      <h1 className='text-2xl text-white font-semibold pt-3 pl-4 lg:text-3xl lg:pt-3 lg:pl-4'>
        All Orders
      </h1>

      {/* horizontal scroll */}
      <div className="overflow-x-auto">

        {/* Header */}
        <div className="flex min-w-[900px] text-white rounded-t-lg px-3 mx-3 py-2 mt-3 bg-[#17181a] lg:px-3 lg:mx-5 lg:py-2 lg:mt-3">

          <div className="w-[120px] lg:w-[15vw]"><h1>Order Id</h1></div>
          <div className="w-[100px] lg:w-[10vw]"><h1>Customer</h1></div>
          <div className="w-[250px] lg:w-[35vw]"><h1>Items</h1></div>
          <div className="w-[80px] lg:w-[8vw]"><h1>Total</h1></div>
          <div className="w-[90px] lg:w-[8vw]"><h1>Payment</h1></div>
          <div className="w-[90px] lg:w-[8vw]"><h1>Status</h1></div>
          <div className="w-[160px] lg:w-[8vw]"><h1>Date</h1></div>

        </div>

        {/* Order 1 */}
        <div className="flex min-w-[900px] text-black text-sm px-3 mx-3 py-2 bg-white lg:px-3 lg:mx-5 lg:py-2">

          <div className="w-[120px] lg:w-[15vw]"><h1>ORD{Ord}</h1></div>
          <div className="w-[100px] lg:w-[10vw]"><h1>Rakesh</h1></div>
          <div className="w-[250px] lg:w-[35vw]"><h1>noodles X 1, Pasta X 2</h1></div>
          <div className="w-[80px] lg:w-[8vw]"><h1>₹450</h1></div>
          <div className="w-[90px] lg:w-[8vw]"><h1>CASH</h1></div>
          <div className="w-[90px] lg:w-[8vw]"><h1 className='text-green-800'>Completed</h1></div>
          <div className="w-[160px] lg:w-[8vw]"><h1>{time}</h1></div>

        </div>

        {/* Order 2 */}
        <div className="flex min-w-[900px] text-black text-sm px-3 mx-3 py-2 bg-white lg:px-3 lg:mx-5 lg:py-2">

          <div className="w-[120px] lg:w-[15vw]"><h1>ORD{Ord}</h1></div>
          <div className="w-[100px] lg:w-[10vw]"><h1>Vikram</h1></div>
          <div className="w-[250px] lg:w-[35vw]">
            <h1>noodles X 1, Pasta X 2, Deserts X 5, Salad X 3</h1>
          </div>
          <div className="w-[80px] lg:w-[8vw]"><h1>₹950</h1></div>
          <div className="w-[90px] lg:w-[8vw]"><h1>UPI</h1></div>
          <div className="w-[90px] lg:w-[8vw]"><h1 className='text-green-800'>Completed</h1></div>
          <div className="w-[160px] lg:w-[8vw]"><h1>{time}</h1></div>

        </div>

      </div>
    </>
  )
}

export default History