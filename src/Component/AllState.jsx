import React, { createContext, useEffect, useRef, useState } from 'react'
import { food_list } from '../assets/frontend_assets/FRassets'
import axios from 'axios'

export const StoreProvider = createContext(null)
const AllState = (props) => {

    let users = {
        name: "",
        email: "",
        password: ""
    }

    const [category, setCategory] = useState([])
    // const [item, setItem] = useState([])
    const [count, setCount] = useState(0)
    const [cartItem, setCartItem] = useState({})
    const [state, setState] = useState(users)
    const [data, setData] = useState([])
    const [show, setShow] = useState('all')
    const [search, setSearch] = useState(" ")
    const [itemApiData, setItemApiData] = useState([])
    const [itemSearch, setItemSearch] = useState("")

    const addCart = (itemId) => {
        if (!cartItem[itemId]) {
            setCartItem((prev) => ({ ...prev, [itemId]: 1 }))

        }
        else {
            setCartItem((prev) => ({ ...prev, [itemId]: cartItem[itemId] + 1 }))
            console.log(cartItem);

        }
    }

    const removeCart = (itemId) => {
        setCartItem((prev) => ({ ...prev, [itemId]: cartItem[itemId] - 1 }))
    }

    const DeleteCart = (itemId) => {
        setCartItem((prev) => ({ ...prev, [itemId]: 0 }))
    }


    let getFilterItem = itemApiData.filter((item) => cartItem[item._id] > 0)

    const getTotal = getFilterItem.reduce((acc, item) => {
        return acc + item.price * cartItem[item._id]
    }, 0)


    const searchFilter = itemApiData.filter((item) => item.foodname.toLowerCase().includes(search.toLowerCase()))


    const setStateValue = (e) => {
        const { name, value } = e.target;
        setState(prev => ({
            ...prev,
            [name]: value
        }));
        // console.log(state)
    }


    console.log(data)



    const foodApiData = async () => {
        let FoodData = await axios.get("https://food-billing-backend.onrender.com/api/food/get")
        setItemApiData(FoodData.data.foodList)
        console.log(FoodData.data.foodList)

    }



    useEffect(() => {
        foodApiData()
    }, [])


    let timer
    const debounceFilter = (e) => {
        clearTimeout(timer)
        timer = setTimeout(() => {
            setItemSearch(e.target.value)
        }, 1000)
        console.log(timer)

    }

    let additemFilter = itemApiData.filter((item) => item.foodname.toLowerCase().includes(itemSearch.toLowerCase()))


    const stateManager = {
        category,
        setCategory,
        count,
        setCount,
        addCart,
        removeCart,
        cartItem,
        DeleteCart,
        setStateValue,
        state,
        data,
        setData,
        setShow,
        show,
        search,
        setSearch,
        getTotal,
        searchFilter,
        additemFilter,
        itemApiData,
        itemSearch,
        debounceFilter,
        foodApiData,
        setState,
        users
    }

    return (
        <>

            <StoreProvider.Provider value={stateManager}>
                {props.children}
            </StoreProvider.Provider>

        </>
    )
}

export default AllState
