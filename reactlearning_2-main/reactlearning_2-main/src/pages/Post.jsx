import { useParams } from "react-router-dom";
import Users from "../Users";
function Post() {
  let { id } = useParams();
  // Find the post using the id from Users data
  let post;
  let user;

  for (let u of Users) {
    post = u.postsData.find((p) => p.id === id);
    if (post) {
      user = u;
      break;
    }
  }

  if (!post) {
    return <h1 className="p-4 text-red-500">Post not found</h1>;
  }

  return (
    <>
      <div className=" shadow-md">
        <div className="w-[900px] mt-8">
          <p className="px-76 font-semibold">Post id: {post.id}</p>
          <img src={post.img} className="mx-auto" alt="" />
        </div>
        <div className="mt-5  ">
          <p className="px-74">{post.caption}</p>
        </div>
      </div>
    </>
  );
}
export default Post;
