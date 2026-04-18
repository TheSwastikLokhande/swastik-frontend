import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../../api/authApi'
import { useAuth } from '../../../context/AuthContext'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { loginUser } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await login(form)
      loginUser(
        {
          name: res.data.name,
          email: res.data.email,
          role: res.data.role,
        },
        res.data.token
      )
      navigate('/products')
    } catch (err) {
      setError('Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center
                    justify-center px-4">
      <div className="bg-white rounded-2xl shadow-sm border
                      border-gray-200 p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome back
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Login to your Swastik account
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm
                          px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700
                               block mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg
                         px-4 py-2.5 text-sm focus:outline-none
                         focus:ring-2 focus:ring-blue-500"
              placeholder="swastik@gmail.com"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700
                               block mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg
                         px-4 py-2.5 text-sm focus:outline-none
                         focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2.5
                       rounded-lg text-sm font-medium
                       hover:bg-blue-700 disabled:opacity-50">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Don't have an account?{' '}
          <Link to="/register"
            className="text-blue-600 font-medium hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  )
}