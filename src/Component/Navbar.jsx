import { useState } from "react";
import logo from "../assets/logo.png";
import User from "../assets/user.png";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [logout, setLogout] = useState(false)

  console.log(open)

  const navStyle = ({ isActive }) =>
    `block py-2  lg:text-md ${isActive ? "text-amber-500 font-semibold" : "text-gray-400"
    }`;

  return (
    <div className="lg:h-[11vh] h-[8.5vh] shadow-md shadow-zinc-900">
      <div className="px-4 lg:pt-1 pt-1 flex items-center justify-between relative">

        {/* Logo */}
        <Link to="/"><img src={logo} alt="logo" className="w-15 lg:w-[5vw]" /></Link>

        {/* Desktop menu */}
        <div className="hidden lg:w-[88%] lg:flex gap-8 lg:text-sm font-semibold">
          <NavLink to="/dashboard" className={navStyle}>DASHBOARD</NavLink>
          <NavLink to="/" className={navStyle}>EXPLORE</NavLink>
          <NavLink to="/items" className={navStyle}>MANAGE ITEMS</NavLink>
          <NavLink to="/category" className={navStyle}>MANAGE CATEGORY</NavLink>
          <NavLink to="/users" className={navStyle}>MANAGE USERS</NavLink>
          <NavLink to="/history" className={navStyle}>ORDER HISTORY</NavLink>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 cursor-pointer">
          <img src={User} alt="user" className="w-15 lg:w-[4vw] cursor-pointer" onClick={() => setLogout(!logout)} />
          {logout ?
            <div className="absolute right-10 top-15 bg-gray-700 text-white px-4 py-2 rounded shadow-md cursor-pointer hover:bg-gray-800 semibold">
              Logout
            </div> : null}

          {/* Hamburger */}
          <div onClick={() => setOpen(!open)} className="relative flex flex-col gap-1 lg:hidden cursor-pointer">

            {open ? 
            <div className=" w-6 ">
              <span className="absolute w-6 h-0.5 bg-amber-500 rotate-45"></span>
              <span className="absolute w-6 h-0.5 bg-amber-500 -rotate-45"></span>
            </div>
              : <>
                <span className="w-6 h-0.5 bg-amber-500"></span>
                <span className="w-6 h-0.5 bg-amber-500"></span>
                <span className="w-6 h-0.5 bg-amber-500"></span>
              </>
            }
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden px-10 w-full text-lg pb-4 flex flex-col gap-2 border-t z-10 bg-black absolute">
          <NavLink to="/dashboard" className={navStyle}>DASHBOARD</NavLink>
          <NavLink to="/" className={navStyle}>EXPLORE</NavLink>
          <NavLink to="/items" className={navStyle}>MANAGE ITEMS</NavLink>
          <NavLink to="/category" className={navStyle}>MANAGE CATEGORY</NavLink>
          <NavLink to="/users" className={navStyle}>MANAGE USERS</NavLink>
          <NavLink to="/history" className={navStyle}>ORDER HISTORY</NavLink>
        </div>
      )}
    </div>
  );
};

export default Navbar;