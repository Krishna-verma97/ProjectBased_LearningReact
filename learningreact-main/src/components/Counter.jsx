import { useState } from "react";

function Counter(){
    let counter= useState(0);
    return(
        <>
          <div className="w-[400px] mx-auto mt-24">
            <h1 className="text-3xl font-semibold">This is a smile counter App</h1>
            <p>Come on Lets count!!!.</p>
            <h1 className="font-semibold text-5xl text-center">{counter}</h1>
            <div className="mt-3 gap-12 flex justify-center">
                <button onClick={()=>{
                    counter = counter+1;
                    console.log(counter)
                }} className="py-2 px-4 bg-orange-600 text-white rounded-2xl">Increment</button>
                <button onClick={()=>{
                    counter=counter-1;
                    console.log(counter)
                }} className="px-4 py-2 text-white bg-orange-600 rounded-2xl">Decrement</button>
            </div>
          </div>


        </>
    )
}
export default Counter;