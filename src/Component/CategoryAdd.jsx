import { useContext } from 'react'
import { StoreProvider } from './AllState'
import upload from '../assets/upload_area.png'

const CategoryAdd = () => {

    const { category, setCategory } = useContext(StoreProvider)

    const getCategory = (e) => {

        const { name, value, files } = e.target

        if (files && files[0]) {
            setCategory({
                ...category,
                [name]: files[0],
            })
        } else {
            setCategory({
                ...category,
                [name]: value,
            })
        }
    }

    return (
        <>
            <div className="border-2 border-zinc-600 w-[95vw] mx-auto my-4 rounded-lg lg:h-[40vw] lg:my-5 lg:mx-5 lg:rounded-lg lg:w-[68%]">

                <div className="bg-white w-[95%] mx-auto my-4 rounded-lg p-4 lg:h-[80vh] lg:w-[95%] lg:ml-5 lg:my-4">

                    {/* Category image */}

                    <div className="relative w-fit py-4 lg:w-fit lg:pl-10 lg:py-6">
                        <img src={upload} alt="" className="w-[30vw] lg:w-auto" />
                        <input
                            type="file"
                            name='url'
                            className='absolute inset-0 opacity-0 cursor-pointer'
                            onChange={getCategory}
                        />
                    </div>


                    {/* Category name */}

                    <div className='flex flex-col py-2 lg:w-[95%] lg:px-10 lg:pb-2'>
                        <label className='text-lg font-semibold py-1 lg:text-xl lg:py-2'>
                            Name
                        </label>

                        <input
                            type="text"
                            placeholder='Category name'
                            name='Category'
                            onChange={getCategory}
                            className='py-2 pl-2 text-black outline-1 outline-zinc-500 rounded-md font-semibold lg:py-1 lg:pl-2'
                        />
                    </div>


                    {/* Category Description */}

                    <div className="flex flex-col py-2 lg:w-[95%] lg:px-10 lg:py-2">
                        <label className='text-lg font-semibold py-1 lg:text-xl lg:py-2'>
                            Description
                        </label>

                        <textarea
                            placeholder='Write Content here..'
                            name='description'
                            onChange={getCategory}
                            className='py-2 h-[20vh] pl-2 text-black outline-1 outline-zinc-500 rounded-md font-semibold lg:py-1 lg:h-[20vh] lg:pl-2'
                        />
                    </div>


                    {/* Button */}

                    <button className='w-full py-2 mt-6 cursor-pointer font-semibold rounded-lg bg-yellow-400 lg:w-[87%] lg:ml-10 lg:py-1.5 lg:mt-8'>
                        Submit
                    </button>

                </div>

            </div>
        </>
    )
}

export default CategoryAdd