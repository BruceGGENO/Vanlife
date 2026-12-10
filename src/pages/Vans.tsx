import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../server'

export type Van = {
    id: string,
    name: string,
    price: number,
    imageUrl: string,
    type: string,
    description?: string
}

function Vans() {
    const [vans, setVans] = useState<Van[]>([])
    useEffect(() => {
        fetch("/api/vans")
            .then(res => res.json())
            .then(data => setVans(data.vans))
    }, [])

    const vanElements = vans.map(van => (
        <div key={van.id} className="flex flex-col gap-2 pl-5">
            <Link to={`/vans/${van.id}`}>
                <img alt={van.name} src={van.imageUrl} className='rounded-md h-70 w-80 md:w-70 md:h-60' />
                <div className="van-info flex flex-col gap-2">
                    <h3 className='font-bold text-xl'>{van.name}</h3>
                    <p>${van.price}<span>/day</span></p>
                </div>
                <button className={`cursor-pointer rounded-md text-white p-4 ${van.type == 'simple' ? 'bg-[#E17654]' : van.type == 'luxury' ? 'bg-[#115E59]' : 'bg-[#161616]'}`}>{van.type}</button>
            </Link>
        </div>
    ))


    return (
        <div className="w-full p-5 flex flex-col justify-center gap-5">
            <h1 className='text-2xl'>Explore our van options</h1>
            <div className='flex gap-5'>
                <button className='bg-[#FFEAD0] p-4 rounded-md cursor-pointer' onClick={() => setVans(vans.filter(i => i.type === 'simple'))}>Simple</button>
                <button className='bg-[#FFEAD0] p-4 rounded-md cursor-pointer' onClick={() => setVans(vans.filter(i => i.type === 'luxury'))}>Luxury</button>
                <button className='bg-[#FFEAD0] p-4 rounded-md cursor-pointer' onClick={() => setVans(vans.filter(i => i.type === 'rugged'))}>Rugged</button>
                <button className='cursor-pointer bg-black text-white p-3 rounded-md'>Clear all filters</button>
            </div>
            <div className="flex flex-wrap gap-10 items-center ">
                {vanElements}
            </div>

        </div>
    )
}

export default Vans