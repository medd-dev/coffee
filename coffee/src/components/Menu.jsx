import React from 'react'
import MenuCard from '../layouts/MenuCard'

const menu = [
    { image:"src/assets/img/menu1.jpg", title:"Cappuccino",},
    { image:"src/assets/img/menu2.jpg", title:"Cappuccino",},
    { image:"src/assets/img/menu3.jpg", title:"Cappuccino",},
    { image:"src/assets/img/menu4.jpg", title:"Cappuccino",},
    { image:"src/assets/img/menu5.jpg", title:"Cappuccino",},
    { image:"src/assets/img/menu6.jpg", title:"Cappuccino",},
]

const Menu = () => {
  return (
    <section className='bg-[#ffdcab] px-6 lg:px-32 py-20 text-center'>
        <h2 className='text-3xl font-semibold'>Our Menu</h2>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-16'>
            {menu.map((item, index)=>(
                <MenuCard key={index} {...item} />
            ))}
        </div>
    </section>
  )
}

export default Menu