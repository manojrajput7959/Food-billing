import React from 'react'
import { menu_list } from '../assets/frontend_assets/FRassets'

const CategoryDisplay = () => {

    return (
        <>
            <div className="border-2 border-amber-400 w-[95vw] mx-auto my-4 rounded-lg lg:w-[27vw] lg:h-[40vw] lg:mt-5">

                {/* searchbar */}

                <div className="pt-4 px-3 relative lg:pt-5 lg:pl-3">
                    <input
                        type="text"
                        placeholder='Search'
                        className='w-full rounded-l bg-white outline-none border-none pl-2 py-2 font-semibold lg:w-[23vw] lg:pl-2 lg:py-2'
                    />

                    <i className='ri-search-line cursor-pointer bg-amber-500 py-2 px-4 rounded-r absolute right-2 lg:right-4'></i>
                </div>


                {/* Category list */}

                <div className="overflow-y-auto w-full h-[70vh] text-white custom-scrollbar mt-3 lg:w-[26.5vw] lg:h-[72vh] lg:mt-3">

                    {menu_list.map((item, index) => (

                        <div
                            key={index}
                            className="flex justify-between items-center px-3  pt-2 pb-4 bg-[#485833] rounded-lg mx-3 mb-3 lg:w-[24vw] lg:px-4 lg:h-[14vh] lg:mb-2 lg:ml-3"
                        >

                            {/* image */}

                            <div className="w-[18vw] h-[15vw] lg:w-[5vw] lg:h-[10vh]  rounded-lg">
                                <img
                                    src={item.menu_image}
                                    alt=""
                                    className='object-cover w-[90vw] h-[18vw] rounded-lg lg:w-[10vw] lg:h-[10vh]'
                                />
                            </div>


                            {/* category name */}

                            <div className="flex-1 pl-3 lg:pr-25 lg:pb-2">
                                <h1 className='text-base font-semibold text-white lg:text-lg'>
                                    {item.menu_name}
                                </h1>
                            </div>


                            {/* delete button */}

                            <div className="text-center">
                                <div className="w-[10vw] h-[10vw] flex justify-center items-center rounded-lg bg-red-600 cursor-pointer lg:w-[3vw] lg:h-[3vw]">
                                    <i className='ri-delete-bin-5-line text-xl lg:text-2xl'></i>
                                </div>
                            </div>

                        </div>

                    ))}

                </div>
            </div>
        </>
    )
}

export default CategoryDisplay