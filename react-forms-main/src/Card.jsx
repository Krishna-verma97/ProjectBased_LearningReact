import kv from "./assets/kv.jpeg"
function Card({name , img ,email}){
    return(
        <>
          <div className="bg-neutral-200  w-40 rounded-lg">
            
                <img className="w-16 object-cover h-16 rounded-full text-center inline" src={img} alt="" />
                <h1 className="mt-2">{name}</h1>
                <p className="text-sm text-neutral-800 overflow-hidden text-ellipsis">{email}</p>
                <p className="text-xs mt-2 text-neutral-600">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</p>         
          </div>
        
        
        </>
    )
}export default Card;