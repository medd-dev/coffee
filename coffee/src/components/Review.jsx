import React from 'react'
import { FaStar, FaStarHalf } from "react-icons/fa";
import ReviewCard from '../layouts/ReviewCard';

const review = [
    {image:"src/assets/img/pic1.png",
     name:"Guy Kendra", 
     rated: [<FaStar />,<FaStar />,<FaStar />,<FaStar />, <FaStarHalf />],
     content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, unde inventore quaerat odit quas voluptas nisi explicabo eius deserunt.",
    },
    {image:"src/assets/img/pic2.png",
     name:"Guy Kendra", 
     rated: [<FaStar />,<FaStar />,<FaStar />, <FaStar />],
     content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, unde inventore quaerat odit quas voluptas nisi explicabo eius deserunt.",
    },
    {image:"src/assets/img/pic3.png",
     name:"Guy Kendra", 
     rated: [<FaStar />,<FaStar />,<FaStar />,<FaStar />, <FaStarHalf />],
     content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, unde inventore quaerat odit quas voluptas nisi explicabo eius deserunt.",
    }
]

const Review = () => {
  return (
    <section className='bg-[#ffdcab] px-6 lg:px-32 py-20 text-center'>
        <h2 className='text-3xl font-semibold text-black mb-10'>Our reviews</h2>
        <div className='flex flex-col lg:flex-row items-center justify-center gap-10'>
            {review.map((rev, index)=>(
                <ReviewCard key={index} {...rev} />
            ))}
        </div>
    </section>
  )
}

export default Review