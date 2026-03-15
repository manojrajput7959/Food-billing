import React, { useContext } from 'react'
import noodles from '../assets/noodles.png'
import ItemCart from '../Component/ItemCart'
import { menu_list } from '../assets/frontend_assets/FRassets'
import { StoreProvider } from './AllState'

const CheckItem = () => {

  const { show, setShow, setSearch } = useContext(StoreProvider)

  return (
    <>
      <div className={`border-2 border-zinc-600 lg:h-[40vw] h-[78vh]  mt-2 lg:my-4 lg:mx-5 lg:rounded-lg rounded-lg mx-2 px-1`}>

        <div className="lg:px-0">

          <div className="text-3xl lg:text-2xl text-white font-semibold py-2 pl-2 lg:pl-5">
            <h1>Categories</h1>
          </div>

          {/* Categories */}

          <div className="flex gap-2 pt-0.2 pl-0 lg:pl-5 w-[93.5vw] lg:w-full lg:h-full h-[48.5vw] overflow-x-auto overflow-y-auto flex-wrap lg:flex-wrap lg:overflow-y-auto custom-scrollbar">

            {/* All items */}

            <div
              onClick={() => setShow("all")}
              className="flex w-[44vw] lg:w-[15vw] h-[22vw] lg:h-[13.5vh] bg-[#575F69] px-2 py-1 lg:px-3 lg:py-4 gap-3 items-center text-white font-semibold rounded-lg">

              <div className="w-[18vw] h-[15vw] lg:w-[5vw] lg:h-[10vh]">
                <img src={noodles} alt="" className="object-cover h-full rounded-lg" />
              </div>

              <div className=''>
                <h1 className='text-lg lg:text-base'>All items</h1>
                <p>20 items</p>
              </div>

            </div>

            {menu_list.map((item, index) => (

              <div
                key={index}
                onClick={() => setShow(item.menu_name)}
                className={show === item.menu_name ?

                  "flex w-[44vw] lg:w-[15vw] h-[22vw] lg:h-[13.5vh] bg-[#433f46] px-3 py-2 lg:px-3 lg:py-2 gap-3 items-center text-white font-semibold rounded-lg border-2 border-amber-500"

                  :

                  "flex w-[44vw] lg:w-[15vw] h-[22vw] lg:h-[13.5vh] bg-[#433f46] px-3 py-2 lg:px-3 lg:py-2 gap-3 items-center text-white font-semibold rounded-lg"
                }>

                <div className="w-[16vw] h-[16vw] lg:w-[5vw] lg:h-[10vh]">
                  <img src={item.menu_image} alt="" className="object-cover  h-full rounded-lg" />
                </div>

                <div>
                  <h1 className='text-lg lg:text-base'>{item.menu_name}</h1>
                  <p>4 items</p>
                </div>

              </div>

            ))}

          </div>

          <hr className="lg:mt-4 mt-1 border-zinc-700" />

        </div>

        {/* Search */}

        <div className="flex justify-center lg:justify-end pt-3">

          <input
            onChange={(e) => setSearch(e.target.value.trim())}
            type="text"
            placeholder="Search"
            className="w-full lg:w-[23vw] rounded-l bg-white outline-none border-none pl-2 py-2 font-semibold"
          />

          <i className="ri-search-line bg-amber-500 py-2 px-4 rounded-r"></i>

        </div>

        <ItemCart />

      </div>
    </>
  )
}

export default CheckItem