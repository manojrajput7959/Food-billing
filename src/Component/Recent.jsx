import React from 'react'

const Recent = () => {
    return (
        <>
            <div className="Container w-full overflow-x-auto lg:max-w-[99vw] lg:pb-6 lg:mx-2 rounded-lg text-white lg:max-h-[full] lg:px-3 px-3 lg:my-8 my-4 bg-[#292D33]">

                <div className="text-xl lg:text-2xl font-semibold py-4 lg:py-6">
                    <i className="ri-history-line px-1"></i>Recent Order
                </div>

                <div className="min-w-[40.625rem]">

                    {/* table head */}
                    <div className="bg-[#383E46] lg:mx-1 rounded-xs py-3 lg:py-2">
                        <div className="grid grid-cols-[2fr_1.2fr_1fr_1fr_1fr_2fr] list-none py-1 lg:pl-3 pl-2 text-base lg:text-lg font-semibold lg:pr-3">
                            <li>Order id</li>
                            <li>Customer</li>
                            <li>Amount</li>
                            <li>Payment</li>
                            <li>Status</li>
                            <li>Time</li>
                        </div>
                    </div>

                    {/* table body */}
                    <div className="lg:mx-1 rounded-xs py-2">
                        <div className="grid grid-cols-[2fr_1.2fr_1fr_1fr_1fr_2fr] text-sm lg:text-sm  py-3 px-3 items-center whitespace-nowrap">
                            <span>ORD174723334562</span>
                            <span>ARPIT</span>
                            <span>₹353.0</span>
                            <span>Cash</span>
                            <span>COMPLETED</span>
                            <span>7/2/2026, 11:30 am</span>
                        </div>
                        <hr className="border-zinc-700" />
                    </div>

                    {/* table body */}
                    <div className="lg:mx-1 rounded-xs py-2">
                        <div className="grid grid-cols-[2fr_1.2fr_1fr_1fr_1fr_2fr] text-sm lg:text-sm py-3 px-3 items-center whitespace-nowrap">
                            <span>ORD174723334562</span>
                            <span>VINOOD</span>
                            <span>₹653.0</span>
                            <span>UPI</span>
                            <span>COMPLETED</span>
                            <span>7/2/2026, 11:30 am</span>
                        </div>
                        <hr className="border-zinc-700" />
                    </div>

                </div>
            </div>
        </>
    )
}

export default Recent