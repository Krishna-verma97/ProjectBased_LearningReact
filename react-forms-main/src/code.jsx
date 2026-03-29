//useRef Hook

// let emailInput = useRef();
//   let nameInput = useRef();
//   function submitHandler(event){
//     event.preventDefault();
//     console.log(nameInput.current.value,emailInput.current.value);
//     nameInput.current.value = '';
//     emailInput.current.value = '';

// let [value,setValue] = useState({name :''})
//   let inputName = useRef();
//   let inputEmail = useRef();
//   function submitHandler(e){
//     e.preventDefault()
//     console.log(value)
//     inputName.current.value = '';
//     inputEmail.current.value = '';
//   }

{/* <div className="mx-auto flex h-screen w-full items-center justify-center ">
        <form className="w-[400px] shadow-lg p-4 rounded-xl" action="" onSubmit={submitHandler}>
          <h1 className="text-xl font-bold ">This is a simple useRef input</h1>
          <p>In useRef we target the input field using the ref attribute and then we can access the value using ref.current.value</p>
          <input type="text" ref={nameInput}  className="w-full border outline-none p-3 rounded-lg my-2" placeholder="Enter name" />
          <input type="text" ref={emailInput}  className="w-full border outline-none p-3 rounded-lg my-2" placeholder="Enter email" />
          <input className="bg-violet-100 text-violet-600 p-3 rounded-lg" type="submit"/>
        </form>
</div> */}


//controlled components

{/* <div className="mx-auto flex h-screen w-full items-center justify-center">
        <form action="" onSubmit={submitHandler}>
          <input type="text" ref={inputName} onChange={(event)=>setValue({...value,name : event.target.value})} placeholder="Name" />
          <input type="text" ref={inputEmail} onChange={(event)=>setValue({...value,email : event.target.value})} placeholder="Email" />
          <input type="submit"/>
        </form>
</div> */}

//bill spliting app

// let[bill,setBill] = useState('😂😍');
// let {register,handleSubmit,reset} = useForm()
// function submitHandler(data){
//   let amount =data.amount;
//   let users = data.users;

//   //let result = Math.floor((amount/users))  or,
//   setBill(Math.floor(amount/users));
//   reset();
// }

// <div className="mx-auto flex h-screen w-full items-center justify-center">
{/* <form action="" className="w-[400px] text-center" onSubmit={handleSubmit(submitHandler)}>
<h1 className="text-5xl font-black ">{bill}</h1>
<h1 className="text-xl font-bold">Split the bill among your friends</h1>
<p className="text-sm text-neutral-500">Lorem ipsum, dolor sit amet consectetur adipisicing.</p>
<div className="mt-4 flex gap-2">
  <input type="text" {...register('amount')} className="w-1/2 border p-3 outline-none rounded-xl" placeholder="Enter amount" />
  <input type="text" {...register('users')} className="w-1/2 border p-3 outline-none rounded-xl" placeholder="Enter Users"/>
</div>
<input type="submit" className="mt-4 w-full rounded-lg hover:cursor-pointer transition bg-black text-white p-3" value="Split the Bill"/>
</form>
</div> */}




// import { useForm } from "react-hook-form";


// function App(){
//   let {register,handleSubmit,reset} = useForm();
//   function submitHandler(data){
//     console.log(data)
//     reset();
//   }
  

  
//   return(
   
//     <>
//       <div className="mx-auto flex h-screen w-full items-center justify-center">
//         {/* <form action="" onSubmit={handleSubmit((data)=>console.log(data))}> */}
//         <form action="" onSubmit={handleSubmit(submitHandler)}>
//           <input {...register('name')} type="text" placeholder="Name" />
//           <input {...register('email')} type="text" placeholder="Email" />
//           <input type="submit"/>
//         </form>
//       </div>

      
    
    
    
//     </>
//   )
// }export default App;

