import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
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
    <div className=''>
      {van ? (
        <div className=''>
          <img alt={van.name} src={van.imageUrl} />
          <i className={`${van.type} selected`}>
            {van.type}
          </i>
          <h2>{van.name}</h2>
          <p className=''><span>${van.price}</span>/day</p>
          <p>{van.description}</p>
          <button className=''>Rent this van</button>
        </div>
      ) : <h2>Loading...</h2>}
    </div>
  )
}

export default VanDetail