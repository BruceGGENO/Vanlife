import React from 'react'
import { Link } from 'react-router-dom'
import hero from '../assets/images/hero.png'

function Home() {
    return (
        <section className="w-full flex-grow bg-center bg-cover" style={{ backgroundImage: `url(${hero})` }}>
            <div className='p-10 text-white flex flex-col gap-10'>
                <h1 className='text-7xl font-bold'>You got the travel plans, we got the travel vans.</h1>
                <p className='text-4xl'>Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.</p>
                <Link to='/vans'>
                    <button className='cursor-pointer bg-[#FF8C38] w-full rounded-md p-4 font-bold text-xl'>Find your van</button>
                </Link>
            </div>
        </section>
    )
}

export default Home