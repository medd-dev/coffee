import React from 'react'
import { FaQuoteRight } from "react-icons/fa";

const ReviewCard = ({image, name, rated, content}) => {
  return (
    <div className='bg-white w-full lg:w-1/4 p-5 rounded-xl'>
        <div className='flex items-center justify-between'>
            <div className='flex items-center gap-2 mb-6'>
                <img src={image} alt="" className='w-1/5 rounded-full'/>
                <div className='flex flex-col justify-center'>
                    <h3>{name}</h3>
                    <div className='flex gap-0.5 text-[#ab6b2e]'>
                        {rated}
                    </div>
                </div>
            </div>
            <div className=''>
                <FaQuoteRight size={48} className='text-[#fde9cc]'/>
            </div>
        </div>
        <p>{content}</p>
    </div>
  )
}

export default ReviewCard