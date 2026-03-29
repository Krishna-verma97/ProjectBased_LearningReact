import { Link } from 'react-router-dom'

function UserCard({ user }) {
  return (
    <Link to={`/${user.username}`} className="hover:cursor-pointer">
      <div className="bg-white shadow-md p-4 rounded-md my-2">
        {/* flex container with justify-between */}
        <div className="flex items-center justify-between">
          
          {/* left side: avatar + name */}
          <div className="flex items-center gap-4">
            <img
              src={user.img}
              alt={user.name}
              className="rounded-full w-16 h-16"
            />
            <div>
              <h3 className="text-lg font-bold">{user.name}</h3>
              <p className="text-sm text-gray-600">@{user.username}</p>
            </div>
          </div>
          
          {/* right side: button */}
          <button className="ml-4 px-4 py-1 border rounded-md bg-blue-200 text-sm">
            Accept
          </button>
        </div>
      </div>
    </Link>
  )
}

export default UserCard
