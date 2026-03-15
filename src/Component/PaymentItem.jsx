import React from 'react';
import OrderDetail from './OrderDetail';
import OrderItems from './OrderItems';
import OrderPayment from './OrderPayment';

const PaymentItem = () => {
  return (
    <div className="border-2 border-amber-400 lg:w-[28vw] max-h-full lg:h-[40vw] lg:py-1 py-4 lg:mx-auto mx-2.5 lg:mt-4 rounded-lg">
      <OrderDetail />
      <OrderItems />
      <OrderPayment />
    </div>
  );
};

export default PaymentItem;