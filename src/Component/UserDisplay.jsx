import React, { useContext } from 'react'
import { StoreProvider } from './AllState'

const UserDisplay = () => {

    const { setData, data } = useContext(StoreProvider)

    const func = (index) => {
        setData(data.filter((_, item) => item !== index))
    }

    return (
        <>
            <div className="border-2 border-zinc-600 w-[95vw] mx-auto my-4 rounded-lg lg:w-[27vw] lg:h-[40vw] lg:my-3">

                {/* search bar */}

                <div className="pt-4 px-3 relative lg:pt-5 lg:pl-3">
                    <input
                        type="text"
                        placeholder='Search'
                        className='w-full rounded-l bg-white outline-none border-none pl-2 py-2 font-semibold lg:w-[23vw] lg:pl-2 lg:py-2'
                    />

                    <i className='ri-search-line cursor-pointer bg-amber-500 py-2 px-4 rounded-r absolute right-2 lg:right-4'></i>
                </div>


                {/* User list */}

                <div className="overflow-y-auto w-full py-2 h-[70vh] text-white custom-scrollbar lg:h-[75vh]">

                    {data.length < 1 ? (
                        <span className='pl-6'>No user Found</span>
                    ) : (
                        data.map((item, index) => (

                            <div
                                key={index}
                                className="flex justify-between items-center px-4 py-3 bg-[#171718] rounded-lg my-3 mx-3 lg:w-[24.5vw] lg:py-4 lg:px-4 lg:h-[13vh] lg:my-4 lg:ml-3.5"
                            >

                                {/* user info */}

                                <div className="flex flex-col gap-1 lg:w-[10vw] lg:mr-4">
                                    <p className='font-semibold text-base lg:text-lg'>
                                        {item.name}
                                    </p>

                                    <p className='text-sm break-all lg:w-[20vw]  lg:h-[1.5vw] lg:rounded-md'>
                                        {item.email}
                                    </p>
                                </div>


                                {/* delete button */}

                                <div
                                    onClick={() => func(index)}
                                    className="w-[10vw] h-[10vw] flex justify-center items-center rounded-lg bg-red-600 cursor-pointer lg:w-[3vw] lg:h-[3vw] lg:mr-1"
                                >
                                    <i className='ri-delete-bin-5-line text-xl lg:text-2xl'></i>
                                </div>

                            </div>

                        ))
                    )}

                </div>

            </div>
        </>
    )
}

export default UserDisplay