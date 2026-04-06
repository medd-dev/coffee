import React, { useState } from 'react'
import { SiCoffeescript } from "react-icons/si";
import { GiHamburgerMenu } from "react-icons/gi";
import {Link} from 'react-scroll'
import { IoMdClose } from "react-icons/io";

// bright-[#ab6b2e]
// bg-[#fde9cc]

const Navbar = () => {


    const [menu, setMenu] = useState(false)

    const handleMenu = () =>{
        setMenu(!menu)
    }

  return (
    <div className='fixed w-full z-10 flex items-center justify-between bg-linear-to-r from-[#fde9cc] to-[#ab6b2e] shadow-[0_3px_10px_rgb(0,0,0,0.2)] px-4 md:px-16 py-4 '>
        {/* logo */}
        <div className='flex items-center gap-2 text-2xl font-bold'>
            <SiCoffeescript />
            <h2>Coffee</h2>
        </div>
        {/* navlinks */}
        <nav className='hidden md:flex items-center gap-6  font-semibold text-lg'>
            <a href="/">Home</a>
            <a href="/">Menu</a>
            <a href="/">About</a>
            <a href="/">Products</a>
            <a href="/">Reviews</a>
        </nav>
        <div className='hidden lg:flex items-center gap-2'>
            <button className='btn '>Login</button>
        </div>
        <div className='flex items-center md:hidden'>
            {menu ? (<IoMdClose onClick={handleMenu} size={25}/>) : (<GiHamburgerMenu size={25} onClick={handleMenu}/>)}
        </div>

        {/* mobil */}
        <div className={`${menu ? "translate-x-0" : "translate-x-full"} lg:hidden flex flex-col absolute bg-black text-white left-0 top-16 font-semibold text-2xl text-center pt-8 pb-4 gap-8 w-full h-fit transition-transform duration-300`}>
            <a href="/">Home</a>
            <a href="/">Menu</a>
            <a href="/">About</a>
            <a href="/">Products</a>
            <a href="/">Reviews</a>
            <button className='btn '>Login</button>
        </div>
    </div>
  )
}

export default Navbar