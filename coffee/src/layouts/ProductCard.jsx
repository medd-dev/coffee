import React from 'react'

const ProductCard = ({image, title, icons, prix}) => {
  return (
    <div className='bg-white w-full lg:w-1/4 rounded-md py-3 px-5 space-y-5'>
        <div>
            <img src={image} alt="" className='rounded-xl object-contain' />
        </div>
        <h3 className='text-2xl font-semibold text-black'>{title}</h3>
        <div className='text-[#ab6b2e]'>
            {icons}
        </div>
        <h3 className='text-xl font-light text-[#ab6b2e]'>{prix} F CFA</h3>
        <button className='btn'>ADD TO CARD</button>
    </div>
  )
}

export default ProductCard