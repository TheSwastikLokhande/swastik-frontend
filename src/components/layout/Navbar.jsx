import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Navbar() {
  const { user, logoutUser } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-2xl font-bold text-gray-800">
            Swastik
          </Link>

          <div className="flex items-center space-x-6">
            <Link 
              to="/products"
              className="text-gray-700 hover:text-blue-600 font-medium"
            >
              Products
            </Link>

            {user ? (
              <>
                <Link 
                  to="/cart"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Cart
                </Link>
                <Link 
                  to="/bookings"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Bookings
                </Link>
                <Link 
                  to="/orders"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Orders
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-red-700"
                >
                  Logout
                </button>
                <span className="text-sm text-gray-500">
                  {user.name}
                </span>
              </>
            ) : (
              <>
                <Link 
                  to="/login"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Login
                </Link>
                <Link 
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
