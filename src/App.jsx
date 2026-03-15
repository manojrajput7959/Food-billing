import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './Pages/Dashboard'
import Explore from './Pages/Explore'
import Items from  './Pages/Items'
import Category from './Pages/Category' 
import Navbar from './Component/Navbar'
import Users from './Pages/Users'
import History from './Pages/History'
import './App.css'
import "remixicon/fonts/remixicon.css";

const App = () => {
  return (
    <>
    <Navbar/>
     <Routes>
      <Route path="/dashboard" element={<Dashboard/>} />
      <Route path="/" element={<Explore/>} />
      <Route path="/items" element={<Items/>} />
      <Route path="/category" element={<Category/>} />
      <Route path="/users" element={<Users/>} />
      <Route path="/history" element={<History/>} />      
      </Routes> 
    </>
  )
}

export default App
