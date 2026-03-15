import React, { useContext } from 'react';
import { StoreProvider } from './AllState';

const OrderPayment = () => {
  const { getTotal } = useContext(StoreProvider);
  const getPrec = (getTotal * 1) / 100; // 1% tax

  return (
    <div className="w-[95vw] mx-auto py-3 text-white lg:w-[25.5vw] lg:mx-3.5 lg:h-[25vh] lg:py-1">
      
      <div className="px-4 lg:px-5">
        {/* Price Summary */}
        <div className="flex justify-between lg:text-sm text-lg">
          <h1>Items:</h1>
          <p className="font-semibold">₹{getTotal}.00</p>
        </div>

        <div className="flex justify-between lg:text-sm text-lg mt-1">
          <h1>Tax (1%):</h1>
          <p>₹{getPrec.toFixed(2)}</p>
        </div>

        <div className="flex justify-between font-semibold mt-1">
          <h1 className='lg:text-sm text-lg'>Total:</h1>
          <p>₹{(getTotal + getPrec).toFixed(2)}</p>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="flex gap-3 px-4 py-3 lg:gap-4 lg:py-2">
        <button className="w-full h-[10vw] text-white rounded-lg lg:text-lg text-lg bg-green-700 lg:w-[20vw] lg:h-[5vh]">
          Cash
        </button>
        <button className="w-full h-[10vw] lg:ml-5 text-white rounded-lg bg-blue-700 lg:w-[20vw] lg:h-[5vh]">
          UPI
        </button>
      </div>

      {/* Submit Order */}
      <div className="px-4">
        <button className="w-full h-[11vw] bg-amber-400 text-black rounded-lg lg:w-[23.4vw] lg:h-[5vh]">
          Place Order
        </button>
      </div>

    </div>
  );
};

export default OrderPayment;