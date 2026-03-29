import { Link } from "react-router-dom";
function MovieCard({img, slug}){
    return(
        <>
          <Link to={`/details/${slug}`}>
            <div className="">
              <img src={img} alt="" className="w-40 h-55 object-cover rounded-xl"/>
            </div>
          </Link>
        
        </>
    )
}export default MovieCard;