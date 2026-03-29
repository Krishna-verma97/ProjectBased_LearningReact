import { useState } from "react";
import Counter from "./components/Counter"
function App(){
  // let age = useState(22);
  // {console.log(age)}
  let [age, setAge] = useState(21);

  return(
    <>
      {/* <h1 className="text-center font-semibold text-4xl mt-32">Hey my age is {age}</h1>
      <div className="text-center">
        <button onClick={()=>{
          // age=22;
          setAge(22);
        }} className="mt-5 px-5 py-2 rounded-lg bg-blue-600">Update my age</button>
      </div> */}
       <Counter/>



    </>
  )
}
export default App;