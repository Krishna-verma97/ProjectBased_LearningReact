import Users from "../Users"
import UserCard from "../components/UserCard";
function Requests(){
    return(
        <>
        <div className="mx-auto   w-[400px] text-center">
            <h2 className="text-2xl font-semibold mt-24">Manage all your requests</h2>
            <p className="text-amber-900 font-semibold">Add or remove Followers by accepting
                 and rejecting the Follow Requests.</p>
             
             {
                 Users.map((user, index) => (
                    <UserCard key={index} user={user} />
                  ))
                  
             }
        
        
        </div>
        
        
        </>
    )
}export default Requests;