import React, { useContext } from 'react';
import addIcon from '../assets/add_icon_green.png';
import removeIcon from '../assets/remove_icon_red.png';
import { StoreProvider } from './AllState';
import { FRassets } from '../assets/frontend_assets/FRassets';

const ItemCart = () => {
  const { searchFilter, search, addCart, show, removeCart, cartItem, itemApiData } = useContext(StoreProvider);

  // Filter items based on selected category
  const CardFilter =
    show === "all"
      ? itemApiData
      : itemApiData.filter((item) => show === item.category);

      console.log(CardFilter)
      
  return (
    <div className="lg:py-4 py-3">
      <div className="lg:px-6 custom-scrollbar w-[93.5vw] lg:w-full lg:h-[15.5vw] h-[38vh] flex flex-wrap lg:flex-wrap lg:gap-2 gap-4 overflow-y-auto ">
        {/* flex gap-2 pt-0.2 pl-0 lg:pl-5 w-[93.5vw] lg:w-full lg:h-full h-[48.5vw] overflow-x-auto overflow-y-auto flex-wrap lg:flex-wrap lg:overflow-y-auto custom-scrollbar */}
        {
          CardFilter.length <= 0 ? <h1 className='text-white text-xl p-4 font-semibold '>Food is Loading...</h1> :
            (search ? searchFilter : CardFilter).map((item, index) => (
              <div
                key={index}
                className="relative lg:w-[20vw] w-[43vw] h-[45vw] lg:h-[15vh] lg:px-4 lg:py-2 pt-3 flex lg:flex-row flex-col items-center lg:justify-between bg-[#2f343b] rounded-lg text-white"
              >
                {/* Image */}
                <div className="lg:w-[5vw] w-[30vw] h-[25vw] lg:h-[10vh]">
                  <img
                    src={item.image}
                    alt={item.foodname}
                    className="object-cover lg:w-[10vw] w-full lg:h-[10vh] rounded-lg"
                  />
                </div>

                {/* Item Details */}
                <div className='lg:pb-0 pb-4 pr-6'>
                  <h1 className="font-semibold">{item.foodname}</h1>
                  <p>₹{item.price}</p>
                </div>

                {/* Add / Remove Cart Controls */}
                {!cartItem[item._id] ? (
                  <img
                    src={FRassets.add_icon_white}
                    alt="Add to cart"
                    onClick={() => addCart(item._id)}
                    className="lg:w-10 lg:relative lg:top-2 lg:h-auto w-[11vw] h-[11vw] right-2 bottom-2 absolute cursor-pointer"
                  />
                ) : (
                  <div className="lg:flex lg:flex-col flex lg:w-auto w-[20vw] bottom-1 right-0 lg:relative lg:top-2 absolute items-center">
                    <img
                      src={addIcon}
                      alt="Increase quantity"
                      onClick={() => addCart(item._id)}
                      className="lg:w-[2vw] w-[6vw] h-[6vw] lg:h-[4vh] cursor-pointer"
                    />
                    <p className='lg:p-0 px-2 text-xl font-semibold'>{cartItem[item._id]}</p>
                    <img
                      src={removeIcon}
                      alt="Decrease quantity"
                      onClick={() => removeCart(item._id)}
                      className="lg:w-[2vw] w-[6vw] h-[6vw] lg:h-[4vh] cursor-pointer"
                    />
                  </div>
                )}
              </div>
            ))
        }
      </div>
    </div>
  );
};

export default ItemCart;