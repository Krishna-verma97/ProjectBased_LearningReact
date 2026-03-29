//import {Routes,Route,Link} from 'react-router-dom'
import Home from './pages/Home';
import Products from "./pages/Products";
import Details from './pages/Details';
import {Routes,Route} from "react-router-dom";
import { Link } from 'react-router-dom';


function App(){
  return(
    <>
    <div className=" flex justify-between border-b">
    <div className="flex font-bold text-2xl">
      <Link to='/'>ReactuseEffect and API's</Link>
    </div>
    <div className="flex gap-5  py-4 px-10">
       <Link to='/'>Home</Link>
       <Link to='/details/:id'>Details</Link>


    </div>
    
    </div>




    <Routes>
      {/* <Route path='/' element={<Home/>}/> */}
      <Route path='/' element={<Products/>}/>
      <Route path='/details/:id' element={<Details/>}/>
    </Routes>
    
    
    
    </>
  )
}export default App;