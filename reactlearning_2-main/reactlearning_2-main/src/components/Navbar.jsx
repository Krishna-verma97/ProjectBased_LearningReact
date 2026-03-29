import { Link } from "react-router-dom";
function Navbar(){
    return(
        <>
        {/* <h1 className="text-3xl text-center font-semibold text-red-500">This is the navbar</h1> */}
        <div className="p-1 border-b border-neutral-100">
            <div className="w-[900px] flex justify-between">
            {/* <a href="/" className="text-2xl font-black">React.SPA.</a> */}
            <Link to='/' className="text-2xl font-black font-bold px-19 py-3">Instagram</Link>
            <div className=" flex gap-2 m-3">
                {/* <a href="/about">About Us</a>
                <a href="">Contact Us</a> */}
                <Link to='/requests'>Requests</Link>
                <Link to='/about'>About Us</Link>
                <Link to='/contact'>Contact Us</Link>
            </div>
            </div>
        </div>
        
        
        
        </>
    )
}export default Navbar;