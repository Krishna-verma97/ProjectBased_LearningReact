import React from 'react'
import { Link } from 'react-router-dom'
import { data } from 'react-router-dom'

function Card(data) {
  return (
    <Link to={`/details/${data.id}`}>
    <div className='w-[260px] border p-2 hover:cursor-pointer transition rounded-2xl'>
        <img className='h-35 px-15' src={data.img} alt="" />
      <h1 className='font-bold mt-2'>{data.title}</h1>
      <p className="font-semibold">₹{Math.floor((data.price)*83)}</p>
      {/* <p className='mt-2'>{data.desc}</p> */}

    </div>
    </Link>
  )
}

export default Card
