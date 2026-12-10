import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { Van } from './Vans'
import '../server'

function VanDetail() {
  const params = useParams()
  const [van, setVan] = useState<Van | null>(null)
  useEffect(() => {
    fetch(`/api/vans/${params.id}`).then(response => response.json()).then(data => setVan(data.vans))
  }, [params.id])
  console.log(van)



  return (
    <div className='p-5 flex flex-col gap-5'>
      <Link to='/vans' className='text-xl'>← Back to all Vans</Link>
      {van ? (
        <div className='flex flex-col sm:flex-row gap-5 sm:gap-10 justify-between'>

          <div className='flex flex-col gap-3'>
            <img alt={van.name} src={van.imageUrl} className='w-150 rounded-xl' />
            <button className={`cursor-pointer rounded-md text-white w-50 p-4 ${van.type == 'simple' ? 'bg-[#E17654]' : van.type == 'luxury' ? 'bg-[#115E59]' : 'bg-[#161616]'}`}>
              {van.type}
            </button>
          </div>
          <div className='flex flex-col gap-5 sm:w-200'>
            <h2 className='text-4xl font-bold'>{van.name}</h2>
            <p className='text-2xl'><span className='font-bold'>${van.price}</span>/day</p>
            <p className='text-2xl'>{van.description}</p>
            <button className='cursor-pointer p-5 bg-amber-600 rounded-xl text-white text-xl'>Rent this van</button>
          </div>
        </div>
      ) : <h2>Loading...</h2>}
    </div>
  )
}

export default VanDetail