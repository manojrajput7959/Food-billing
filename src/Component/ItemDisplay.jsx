import React, { useContext } from 'react'
import { StoreProvider } from './AllState'
import axios from 'axios'

const ItemDisplay = () => {

    const { additemFilter, itemApiData, itemSearch, debounceFilter, foodApiData } = useContext(StoreProvider)

    const deleteFoodList = async (foodId) => {
        try {

            await axios.delete("https://food-billing-backend.onrender.com/api/food/remove", {
                data: { id: foodId }
            })

            await foodApiData()

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <div className="border-2 border-zinc-600 w-[95vw] mx-auto my-4 rounded-lg lg:w-[27vw] lg:h-[40.5vw] lg:my-3">

                {/* searchbar */}

                <div className="pt-4 px-3 relative lg:pt-5 lg:pl-3">
                    <input
                        type="text"
                        placeholder='Search'
                        onChange={(e) => debounceFilter(e)}
                        className='w-full rounded-l bg-white outline-none border-none pl-2 py-2 font-semibold lg:w-[23vw] lg:pl-2 lg:py-2'
                    />

                    <i className='ri-search-line cursor-pointer bg-amber-500 py-2 px-4 rounded-r absolute right-2 lg:right-4'></i>
                </div>


                {/* Item list */}

                {
                    !itemApiData.length ?

                        <h1 className='text-white text-lg pl-4 pt-4 lg:text-xl lg:pl-6 lg:pt-6'>
                            Food is not found
                        </h1>

                        :

                        <div className="overflow-y-auto lg:w-full lg:mt-2.5 mt-2.7 w-[98vw] h-[70vh] text-white custom-scrollbar lg:h-[75vh]">

                            {
                                (itemSearch ? additemFilter : itemApiData).map((item, index) => (

                                    <div
                                        key={index}
                                        className="flex justify-between items-center px-3 py-3 bg-[#656769] rounded-lg mx-3 my-3 lg:w-[24vw] lg:py-4 lg:px-4 lg:h-[15vh] lg:my-4 lg:ml-3.5"
                                    >

                                        {/* image */}

                                        <div className="w-[18vw] h-[14vw] lg:w-[5vw] lg:h-[10vh] rounded-lg">
                                            <img
                                                src={item.image}
                                                alt=""
                                                className='object-cover w-full h-full rounded-lg lg:w-[10vw] lg:h-[10vh]'
                                            />
                                        </div>

                                        {/* item info */}

                                        <div className="flex-1 pl-3 flex flex-col lg:w-[10vw] lg:mr-4">
                                            <h1 className='lg:text-sm text-lg font-semibold lg:text-md lg:py-3'>
                                                {item.foodname}
                                            </h1>

                                            <p className='w-fit px-2 lg:pb-1 text-black bg-yellow-400 rounded text-xs lg:w-[5vw] lg:h-[1.5vw] lg:text-sm lg:text-center'>
                                                ₹{item.price}
                                            </p>
                                        </div>


                                        {/* delete button */}

                                        <div
                                            className="w-[10vw] h-[10vw] flex justify-center items-center rounded-lg bg-red-600 cursor-pointer lg:w-[3vw] lg:h-[3vw] lg:mr-1"
                                            onClick={() => deleteFoodList(item._id)}
                                        >
                                            <i className='ri-delete-bin-5-line text-xl lg:text-2xl'></i>
                                        </div>

                                    </div>

                                ))
                            }

                        </div>
                }

            </div>
        </>
    )
}

export default ItemDisplay