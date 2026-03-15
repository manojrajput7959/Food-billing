import React from 'react';

const OrderDetail = () => {
  return (
    <div className="pt-2">
      {/* Customer Name */}
      <div className="flex gap-2 px-3 lg:justify-center justify-between lg:pb-2 lg:items-center pt-2 lg:gap-3 lg:px-1 lg:pt-1">
        <label className="text-white font-semibold text-lg lg:text-sm">Customer name</label>
        <input
          type="text"
          placeholder="Name"
          className="bg-white border-none pl-2 w-[62vw] h-[8vw] outline-none rounded-md lg:pl-1 lg:w-[17vw] lg:h-[2vw]"
        />
      </div>

      {/* Mobile Number */}
      <div className="flex gap-2 px-3 lg:justify-center justify-between lg:items-center pt-2 lg:gap-3 lg:px-1 lg:pt-1">
        <label className="text-white font-semibold text-lg lg:text-sm">Mobile number</label>
        <input
          type="text"
          placeholder="Number"
          className="bg-white border-none pl-2 w-[62vw] h-[8vw] outline-none rounded-md lg:pl-1 lg:w-[17vw] lg:h-[2vw]"
        />
      </div>

      <hr className="mx-4 mt-3 border-zinc-700" />
    </div>
  );
};

export default OrderDetail;