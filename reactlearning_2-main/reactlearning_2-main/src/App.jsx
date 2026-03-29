import {Route,Routes} from "react-router-dom"
import Home from "./pages/Home";
import About from "./pages/About";
import Requests from "./pages/request"
import Navbar from "./components/Navbar"
import Error from "./pages/Error"
import Post from "./pages/Post"
import UsersDetails from "./pages/UsersDetails"
function App(){
  return(
    <>
    <Navbar/>
    

    <Routes>
      <Route path="/" element={<Requests/>}/>
      <Route path="/About" element={<About/>}/>
      <Route path="/:username" element={<UsersDetails/>}/>
      <Route path="/Requests" element={<Requests/>}/>
      <Route path="/post/:id" element={<Post/>}></Route>
      <Route path="*" element={<Error/>}/>
    
    
    </Routes>
    
    
    </>

  )
}export default App;