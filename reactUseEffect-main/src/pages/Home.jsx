import React, { useState } from 'react'
import { useEffect } from 'react';

function Home(){
    let [data,setData]=useState(0)
    useEffect(()=>{
        console.log('Home mounted')
        return ()=>{
            console.log('Home unmounted')
        }
    },[])
    return(
        <>
          <div className="mt-24">
            <h1 className="text-center text-2xl font-bold">This is Home page and data is {data}</h1>
             <div className="text-center text-2xl font-bold">
                <button onClick={()=>{
                    setData(data+1)
                }} className="bg-voilet-100 p-3 mt-4 text-violet-700">Update Data</button>
             </div>
         
         
         </div>
        
        
        </>
    )
}export default Home;