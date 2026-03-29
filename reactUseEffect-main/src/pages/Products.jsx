import axios from 'axios'
import React,{ useEffect, useState } from 'react'
import Card from '../components/Card'

function Products() {
    let [products,setProducts]=useState([])
    useEffect(()=>{//ensures the component is not re-rendere0zzd.
                axios.get('https://fakestoreapi.com/products').then((products)=>{
            setProducts(products.data)
            console.log(products)
        })
    },[])//use of []ensures the infinite loop does not going.
  return (
    <div>
      <div className="flex flex-wrap gap-4 mt-24 justify-center">
    {
    
    products.length > 0 ?  products.map(product=><Card key={product.id} id={product.id} price={product.price} img={product.image} title={product.title} desc={product.description}/>)
     : <div className="font-bold text-center text-4xl">Loading...</div>   
    
    }
       
      </div>
    </div>
  )
}

export default Products
