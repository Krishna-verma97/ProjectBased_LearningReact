//import { useSearchParams } from "react-router-dom";
import Users from "../Users";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
function UsersDetails() {
  let {id} = useParams();
  //const {username} = useSearchParams();
  let { username } = useParams();
  let user = Users.find((user) => user.username == username);
  return (
    <>
      <div className="bg-white ml-60 h-[100%]  shadow-md mt-10 p-4 rounded-md my-2 text-left">
        <div className="flex gap-6 ml-3">
          <p>{user.id}</p>
          <img src={user.img} className="rounded-full w-18 h-18" alt="" />

          <div className="flex gap-20 ">
            <div className="mt-1">
              <h3 className="text-lg font-bold">{user.name}</h3>
              <p className="text-sm text-gray-600">@{user.username}</p>
            </div>
            <div className=" py-3  mt-2 text-gray-500">
              Followers: {user.followers} • Following: {user.following}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-sm">{user.bio}</p>
          <p className="text-sm">Visit our website : {user.website}</p>
        </div>
        <div className="text-center mt-10 py-5 font-semibold  bg-white shadow-md rounded-md">
          Stories
        </div>
        <div className="flex gap-4 ml-5">
          {user.stories.map((story, index) => (
            <div
              key={index}
              className="w-20 h-20 break-words whitespace-nowrap rounded-full border-2 border-red-500 mt-5 ml- flex items-center justify-center text-xs p-2 hover:scale-105 transition "
            >
              {story}
            </div>
          ))}
        </div>
        <div className="text-center mt-0 py-5 font-semibold  bg-white shadow-md rounded-md">
          Posts
        </div>
       
       <div className="flex gap-4 ml-5">
            {user.postsData.map((post,index)=>(
              <Link to={`/post/${post.id}`}  key={index}>
              < div className="w-60 h-70 rounded-xl border-1 mt-5 shadow-md p-2 hover:scale-105 transition "> 
              {post.type === "image" ? (<img src={post.img} alt="" className="rounded-lg mb-2" />) 
              : (<video src={post.video} controls className="rounded-lg w-full h-56 mb-2 object-cover" ></video>

              )}
              
              
              <p className="text-sm">{post.caption}</p>
              </div>
              </Link>
            ))}
        </div>
       
       
        </div>



  
        
      
    </>
  )
}
export default UsersDetails;
