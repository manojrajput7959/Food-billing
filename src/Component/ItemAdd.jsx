import React, { useState } from 'react'
import upload from '../assets/upload_area.png'
import axios from 'axios'

const ItemAdd = () => {

    const [image, setImage] = useState(null)

    const [itemData, setItem] = useState({
        foodname: "",
        price: "",
        category: ""
    })

    const CategoryData = ["Salad", "Rolls", "Deserts", "Sandwich", "Cake", "Pure Veg", "Pasta", "Noodles"]

    const getData = (e) => {
        setItem({
            ...itemData,
            [e.target.name]: e.target.value
        })
    }

    const getCategory = async (e) => {
        e.preventDefault()

        const formData = new FormData()
        formData.append("image", image)
        formData.append("foodname", itemData.foodname)
        formData.append("price", Number(itemData.price))
        formData.append("category", itemData.category)

        try {
            await axios.post("https://food-billing-backend.onrender.com/api/food/add", formData)

            setItem({
                foodname: "",
                price: "",
                category: ""
            })

            setImage(null)
        }
        catch (err) {
            console.log(err)
        }
    }

    return (
        <>
            <div className="border-2 border-amber-400 w-[95vw] mx-auto my-4 rounded-lg lg:h-[40.5vw] lg:my-3 lg:mx-5 lg:rounded-lg lg:w-[68%]">

                <div className=" relative bg-white w-[95%] mx-auto my-3 p-4 rounded-lg lg:h-[83vh] lg:w-[95%] lg:pt-10 lg:ml-5 lg:my-2">

                    {/* Image Upload */}

                    <div className="relative w-fit py-4 lg:w-[14vw] lg:pl-10 lg:py-6">
                        <img
                            src={image ? URL.createObjectURL(image) : upload}
                            alt=""
                            className='w-full h-full object-cover rounded-lg'
                        />

                        <input
                            type="file"
                            name='image'
                            className='absolute inset-0 opacity-0 cursor-pointer'
                            onChange={(e) => setImage(e.target.files[0])}
                            required
                        />
                    </div>


                    {/* Item Name */}

                    <div className='flex flex-col py-2 lg:w-[95%] lg:px-10'>
                        <label className='text-sm font-semibold py-1 lg:text-md lg:py-2'>
                            Name
                        </label>

                        <input
                            type="text"
                            placeholder='Item name'
                            name='foodname'
                            value={itemData.foodname}
                            onChange={getData}
                            className='py-2 pl-2 text-black outline-1 outline-zinc-500 rounded-md font-semibold lg:py-1 lg:pl-2'
                            required
                        />
                    </div>


                    {/* Category */}

                    <div className='flex flex-col py-2 lg:w-[95%] lg:px-10 lg:py-3'>
                        <label className='text-sm font-semibold py-1 lg:text-md lg:py-2'>
                            Category
                        </label>

                        <select
                            name='category'
                            value={itemData.category}
                            onChange={getData}
                            className='py-2 pl-2 text-black outline-1 outline-zinc-500 rounded-md font-semibold lg:py-1 lg:pl-2'
                            required
                        >
                            <option>--select Category---</option>

                            {CategoryData.map((item, index) => (
                                <option key={index} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>


                    {/* Price */}

                    <div className='flex flex-col py-2 lg:w-[95%] lg:px-10'>
                        <label className='text-sm font-semibold py-1 lg:text-md lg:py-2'>
                            Price
                        </label>

                        <input
                            type="text"
                            placeholder='price'
                            value={itemData.price}
                            name='price'
                            onChange={getData}
                            className='py-2 pl-2 text-black outline-1 outline-zinc-500 rounded-md font-semibold lg:py-1 lg:pl-2'
                            required
                        />
                    </div>


                    {/* Submit */}

                    <button
                        type='submit'
                        onClick={getCategory}
                        className='w-full py-2 mt-5 cursor-pointer font-semibold rounded-lg bg-yellow-400 lg:w-[87%] lg:ml-10 lg:py-1 lg:mt-4'
                    >
                        Submit
                    </button>

                </div>
            </div>
        </>
    )
}

export default ItemAdd