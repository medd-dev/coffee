import React from 'react'
import ProductCard from '../layouts/ProductCard'

const products = [
    {image:"src/assets/img/product1.jpg", title:"Nexpresso", icons:"⭐⭐⭐⭐⭐", prix:'25 000'},
    {image:"src/assets/img/product2.jpg", title:"Aeropresso", icons:"⭐⭐⭐⭐",prix:'12 000'},
    {image:"src/assets/img/product3.jpg", title:"Nextex", icons:"⭐⭐⭐⭐⭐",prix:'8 000'},
]

const Products = () => {
  return (
    <section className='bg-[#ffdcab] px-6 lg:px-32 py-20 text-center'>
        <h2 className='text-3xl font-semibold'>Our Products</h2>
        <div className='flex flex-col lg:flex-row items-center justify-center gap-12 mt-12'>
            {products.map((prod, index)=>(
                <ProductCard key={index} {...prod}/>
            ))}
        </div>
    </section>
  )
}

export default Products