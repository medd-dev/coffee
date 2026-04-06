import React from 'react'
import { FaCartShopping } from "react-icons/fa6";

const MenuCard = ({image, title}) => {
  return (
    <div className='bg-white w-full p-4 rounded-lg text-center space-y-4'>
        <div className='mb-10'>
            <img src={image} alt="" className='rounded-lg'/>
        </div>
        <h3 className='text-2xl font-semibold'>{title}</h3>
        <div className='flex flex-row items-center justify-between'>
            <div className='flex flex-wrap gap-2'>
                <button className='px-1 py-0.5 md:px-3 md:py-2  bg-[#ffdcab] font-semibold text-sm border-2 text-black rounded-md border-[#ab6b2e]'>Hot</button>
                <button className='px-3 py-2 bg-[#ffdcab] font-semibold text-sm border-2 text-black rounded-md border-[#ab6b2e]'>Cold</button>
            </div>
            <div className='px-3 py-2 bg-[#ffdcab] rounded-xl text-black'>
                <FaCartShopping size={24} className=''/>
            </div>
        </div>
    </div>
  )
}

export default MenuCard