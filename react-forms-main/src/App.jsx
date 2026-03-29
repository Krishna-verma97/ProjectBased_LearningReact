//import {useRef, useState} from "react";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Card from "./Card";


function App(){
  let [users,setUsers] =useState([]);
  let{register, handleSubmit, reset} = useForm();
  function addUserHandler(data){
      setUsers([...users,data])
      reset();
  }
  return(
    <>
      <form action="" className="w-full m-2 flex justify-center gap-2" onSubmit={handleSubmit(addUserHandler)}>
        <input {...register('name')} type="text" placeholder="Name"className="p-2 text-black border rounded-xl"/>
        <input {...register('email')} type="email" placeholder="Email" className="p-2 text-black border rounded-xl"/>
        <input {...register('image')} type="text" placeholder="Image" className="p-2 text-black border rounded-xl"/>
        <input type="submit" value="Add the user" className="p-2 border bg-black  rounded-xl m-1 text-white"/>
      </form>
      <div className="mx-auto flex gap-3 flex-wrap h-screen w-full items-center justify-center">
          {
            users.length >0 ? users.map(user=>  <Card name={user.name} img={user.img} email={user.email}/>) : <h1>No Users</h1>
          }
      </div>
    
    
    </>
  )
}export default App;