import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../../../api/authApi'
import { useAuth } from '../../../context/AuthContext'

export default function Register() {
  const [form, setForm] = useState({
    name: '', email: '', password: '',
    phone: '', address: ''
  })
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
      const res = await register(form)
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
      setError(
        err.response?.data?.message || 'Registration failed'
      )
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
          Create account
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Join Swastik Computer Services
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm
                          px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: 'Full name', name: 'name',
              type: 'text', placeholder: 'Swastik Lokhande' },
            { label: 'Email', name: 'email',
              type: 'email', placeholder: 'swastik@gmail.com' },
            { label: 'Password', name: 'password',
              type: 'password', placeholder: '••••••••' },
            { label: 'Phone', name: 'phone',
              type: 'text', placeholder: '9370925394' },
            { label: 'Address', name: 'address',
              type: 'text', placeholder: 'Pimpri-Chinchwad, Pune' },
          ].map((field) => (
            <div key={field.name}>
              <label className="text-sm font-medium
                                 text-gray-700 block mb-1">
                {field.label}
              </label>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                required={['name','email','password']
                  .includes(field.name)}
                placeholder={field.placeholder}
                className="w-full border border-gray-300
                           rounded-lg px-4 py-2.5 text-sm
                           focus:outline-none focus:ring-2
                           focus:ring-blue-500"
              />
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2.5
                       rounded-lg text-sm font-medium
                       hover:bg-blue-700 disabled:opacity-50">
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login"
            className="text-blue-600 font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}