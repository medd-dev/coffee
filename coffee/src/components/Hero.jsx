import React from 'react'
import heroImg from '../assets/img/home.png'

const Hero = () => {
  return (
    <section className='min-h-screen flex flex-col lg:flex-row justify-center lg:justify-between items-center px-6 lg:px-32 gap-10 bg-linear-to-r from-[#ffdcab] to-[#ab6b2e]'>
            {/* left content */}
            <div className='w-full lg:w-2/4 space-y-4 mt-14 lg:mt-0'>
                <h2 className='text-2xl md:text-5xl font-extrabold text-black max-w-xl leading-tight mb-7'>
                    Start your day with a streaming cup of coffee 
                </h2>
                <p className='max-w-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas nihil reiciendis mollitia voluptates. Recusandae pariatur at, et provident voluptas cumque!</p>

                <div className='flex items-center gap-10 mt-10'>
                    <button className='btn'>
                        Add to card
                    </button>
                    <button className='btn'>
                        More menu
                    </button>
                </div>
            </div>
            {/* right content */}
            <div className='relative'>
                <img src={heroImg} alt=""  className='relative'/>
                <div className='absolute bottom-10 -left-20 bg-white px-8 py-2 rounded-full '>
                    <p>Capuccino</p>
                </div>
                <div className='absolute top-10 -right-6 bg-white px-8 py-2 rounded-full '>
                    <p>14K</p>
                </div>
            </div>
    </section>
  )
}

export default Hero