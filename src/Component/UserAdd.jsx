import React, { useContext, useRef, useState } from 'react'
import { StoreProvider } from './AllState'

const UserAdd = () => {

    const { setState, setData, data, users, setStateValue, state } = useContext(StoreProvider)

    const [validName, setValidName] = useState("")
    const [validEmail, setvalidEmail] = useState("")
    const [validPassword, setvalidPassword] = useState("")
    const [show, setShow] = useState(false)

    const input = useRef(null)

    const nameRegex = /^[A-Za-z ]+$/
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$%&]).+$/

    const addFunc = () => {

        if (!nameRegex.test(state.name)) {
            return setValidName("Invalid name")
        } else if (state.name.length < 2) {
            return setValidName("Invalid name length")
        } else {
            setValidName("")
        }

        if (!emailRegex.test(state.email)) {
            return setvalidEmail("Invalid email")
        } else if (state.email.length < 12) {
            return setvalidEmail("Invalid email length")
        } else {
            setvalidEmail("")
        }

        if (!passwordRegex.test(state.password)) {
            return setvalidPassword("Password must contain upper, lower, number, symbol")
        } else if (state.password.length < 5) {
            return setvalidPassword("Invalid password length")
        } else {
            setvalidPassword("")
        }

        setData([...data, state])
        setState(users)
        input.current.focus()
    }

    return (
        <>
            <div className="border-2 border-zinc-600 w-[95vw] mx-auto my-4 rounded-lg lg:h-[40vw] lg:my-5 lg:mx-5 lg:rounded-lg lg:w-[68%]">

                <div className="bg-white w-[95%] mx-auto my-4 rounded-lg p-4 lg:max-h-[90vh] lg:w-[95%] lg:ml-5 lg:mt-4">

                    {/* Name */}

                    <div className='flex flex-col w-full py-2 lg:w-[95%] lg:px-10 lg:pt-2 lg:pb-2'>
                        <label className='text-sm font-semibold py-1 lg:text-md lg:py-2'>Name</label>

                        <input
                            ref={input}
                            type="text"
                            placeholder='Name'
                            name='name'
                            className='py-2 pl-2 text-black outline-1 outline-zinc-500 rounded-md font-semibold lg:py-1 lg:pl-2'
                            value={state.name}
                            onChange={setStateValue}
                        />

                        <span className='text-red-600 text-sm py-1'>{validName}</span>
                    </div>


                    {/* Email */}

                    <div className='flex flex-col w-full py-2 lg:w-[95%] lg:px-10 lg:pb-2'>
                        <label className='text-sm font-semibold py-1 lg:text-md lg:py-2'>Email</label>

                        <input
                            type="text"
                            placeholder='Email'
                            name='email'
                            className='py-2 pl-2 text-black outline-1 outline-zinc-500 rounded-md font-semibold lg:py-1 lg:pl-2'
                            value={state.email}
                            onChange={setStateValue}
                        />

                        <span className='text-red-600 text-sm py-1'>{validEmail}</span>
                    </div>


                    {/* Password */}

                    <div className='flex flex-col w-full py-2 lg:w-[95%] lg:px-10'>
                        <label className='text-sm font-semibold py-1 lg:text-md lg:py-2'>Password</label>

                        <div className="flex relative">
                            <input
                                type={show ? "text" : "password"}
                                placeholder='Password'
                                name='password'
                                className='py-2 pl-2 text-black outline-1 outline-zinc-500 rounded-md font-semibold w-full lg:py-1 lg:pl-2 lg:w-full'
                                value={state.password}
                                onChange={setStateValue}
                            />

                            <i
                                onClick={() => setShow(!show)}
                                className={`${show ? "ri-eye-line" : "ri-eye-off-line"} absolute right-3 top-2 lg:top-0.5 text-xl`}
                            ></i>
                        </div>

                        <span className='text-red-600 text-sm py-1'>{validPassword}</span>
                    </div>


                    {/* Button */}

                    <button
                        className='w-full py-2 mt-6 font-semibold rounded-lg bg-yellow-400 cursor-pointer lg:w-[87%] lg:ml-10 lg:py-1.5 lg:my-8'
                        onClick={addFunc}
                    >
                        Submit
                    </button>

                </div>

            </div>
        </>
    )
}

export default UserAdd