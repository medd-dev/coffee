import React from 'react'
import aboutImg from '../assets/img/about.jpg'

const About = () => {
  return (
    <section className='bg-[#ffdcab] px-6 lg:px-32 py-16 text-center'>
        <h2 className='text-3xl font-semibold mb-10'>About Us</h2>
        <div className='flex flex-col md:flex-row items-center justify-center gap-10'>
            {/* left content */}
            <div className='w-full lg:w-2/4'>
                <img src={aboutImg} alt="" className='rounded-md object-cover'/>
            </div>
            {/* right content */}
            <div className='w-full lg:w-2/4 space-y-4 text-left'>
                <h3 className='text-xl font-semibold'>What make our coffe special ?</h3>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Fugit alias qui necessitatibus aspernatur laboriosam atque consequuntur. Eos officiis, exercitationem incidunt inventore ipsum iste? Officiis sunt sit laudantium dolores libero in!
                </p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque voluptate quam cumque nobis eaque delectus ipsum aliquam, odio accusantium!</p>
                <button className='btn'>Learn more</button>
            </div>
        </div>
    </section>
  )
}

export default About