import React, { useContext } from 'react';
import { StoreProvider } from './AllState';
import addIcon from '../assets/add_icon_green.png';
import removeIcon from '../assets/remove_icon_red.png';

const OrderItems = () => {
  const { addCart, removeCart, cartItem, DeleteCart, itemApiData } = useContext(StoreProvider);

  // Filter items that are in the cart
  const cartItems = itemApiData.filter((item) => cartItem[item._id] > 0);

  return (
    <>
      <div className="w-[90vw] h-[85vw] px-3 overflow-y-auto custom-scrollbar text-white lg:w-[25vw] lg:px-2 lg:mx-4 lg:h-[20vw]">
        {cartItems.length > 0 ? (
          cartItems.map((item, index) => (
            <div
              key={index}
              className="w-full mt-3 px-3 py-2 h-[23vw] rounded-lg bg-[#38393a] flex justify-between lg:w-full lg:mt-3 lg:px-4 lg:py-2 lg:h-[12vh] lg:flex-row"
            >
              {/* Item Details and Quantity Controls */}
              <div className="flex flex-col  gap-2">
                <h1 className="text-md lg:text-md font-semibold">{item.foodname}</h1>
                <div className="flex items-center gap-2">
                  <img
                    src={addIcon}
                    alt="Increase quantity"
                    onClick={() => addCart(item._id)}
                    className="w-[8vw] h-[8vw] cursor-pointer lg:w-[2vw] lg:h-[4vh]"
                  />
                  <p className="lg:text-sm text-xl">{cartItem[item._id]}</p>
                  <img
                    src={removeIcon}
                    alt="Decrease quantity"
                    onClick={() => removeCart(item._id)}
                    className="w-[8vw] h-[8vw] cursor-pointer lg:w-[2vw] lg:h-[4vh]"
                  />
                </div>
              </div>

              {/* Price and Delete */}
              <div className="flex lg:flex-col gap-1 items-center  lg:justify-center mt-2 lg:mt-0">
                <p className='lg:text-sm text-lg lg:p-auto pr-2'>₹{item.price * cartItem[item._id]}</p>
                <div
                  className="w-[13vw] h-[13vw] flex justify-center items-center rounded-lg bg-red-600 cursor-pointer lg:w-[2.5vw] lg:h-[2.5vw]"
                  onClick={() => DeleteCart(item._id)}
                >
                  <i className="ri-delete-bin-5-line text-3xl lg:text-2xl"></i>
                </div>
              </div>
            </div>
          ))
        ) : (
          <h1 className="text-center mt-5 lg:mt-5">Your cart is empty</h1>
        )}
      </div>

      <hr className="mt-1 mx-3 border-zinc-700 lg:mt-1 lg:mx-4" />
    </>
  );
};

export default OrderItems;