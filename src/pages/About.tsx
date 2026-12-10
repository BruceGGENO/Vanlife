import React from 'react'
import about from '../assets/images/about.png'
import { Link } from 'react-router-dom'

function About() {
    return (
        <div className='flex flex-col'>
            <div className='w-full bg-amber-200'>
                <img src={about} alt="About image" className='h-50 sm:h-auto w-full' />
            </div>
            <div className='flex flex-col gap-10 p-5 sm:p-20'>
                <h1 className='text-5xl'>Don’t squeeze in a sedan when you could relax in a van.</h1>
                <p className='text-2xl'>Our mission is to enliven your road trip with the perfect travel van rental. Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
                    (Hitch costs extra 😉)</p>
                <p className='text-2xl'>Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.</p>
                <div className='p-10 bg-[#FFCC8D] rounded-2xl flex flex-col gap-4'>
                    <p className='text-4xl font-bold'>Your destination is waiting.
                        Your van is ready.</p>
                    <Link to='/vans' className='p-4 bg-black text-white rounded-md w-50'>Explore our Vans</Link>
                </div>
            </div>
        </div>
    )
}

export default About