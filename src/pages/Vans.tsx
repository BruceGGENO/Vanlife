import { useState, useEffect } from 'react'
import '../server'

type Van = {
    id: string,
    name: string,
    price: number,
    imageUrl: string,
    type: string
}

function Vans() {
    const [vans, setVans] = useState<Van[]>([])
    useEffect(() => {
        fetch("/api/vans")
            .then(res => res.json())
            .then(data => setVans(data.vans))
    }, [])

    const vanElements = vans.map(van => (
        <div key={van.id} className="flex flex-col gap-2">
            <img alt={van.name} src={van.imageUrl} className='rounded-md h-70 w-80 md:w-70 md:h-60' />
            <div className="van-info flex flex-col gap-2">
                <h3 className='font-bold'>{van.name}</h3>
                <p>${van.price}<span>/day</span></p>
            </div>
            <button className={`rounded-md text-white p-4 ${van.type == 'simple' ? 'bg-[#E17654]' : van.type == 'luxury' ? 'bg-[#115E59]' : 'bg-[#161616]'}`}>{van.type}</button>
        </div>
    ))

    return (
        <div className="w-full p-5 flex flex-col justify-center gap-5">
            <h1 className='text-2xl'>Explore our van options</h1>
            <div className="flex flex-wrap gap-10 items-center ">
                {vanElements}
            </div>
        </div>
    )
}

export default Vans