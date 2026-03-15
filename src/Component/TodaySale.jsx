import React from 'react'

const TodaySale = () => {
  return (
    <>
      <div className='lg:ml-2 mx-2 lg:mt-4 my-3 py-5 rounded-sm pr-14 pl-2 lg:pl-0 lg:pr-0 lg:w-[49vw] h-[18vw]  lg:h-[5vw] bg-[#292D33] flex lg:gap-0 gap-5  items-center'>
        <div className="text-[#2AA683] bg-[#273737] lg:w-[3vw] lg:h-[2.8vw] h-[12vw] w-[12vw] rounded-full lg:text-3xl  flex justify-center lg:pt-0 pt-1 items-center text-2xl lg:mx-3">₹</div>
        <div className="">
            <p className='text-gray-400 text-lg lg:text-xs'>Today's Sales</p>
             <h1 className='text-gray-200 font-semibold text-lg lg:text-lg lg:font-semibold'>₹7000.94</h1>
        </div>
      </div>
    </>
  )
}

export default TodaySale
