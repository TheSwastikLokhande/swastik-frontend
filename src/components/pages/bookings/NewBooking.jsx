import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createBooking } from '../../../api/bookingApi.jS'

export default function NewBooking() {
  const [form, setForm] = useState({
    deviceType: '',
    issueDescription: '',
    address: '',
    preferredDate: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await createBooking({
        ...form,
        preferredDate: new Date(form.preferredDate).toISOString()
          .slice(0, 19),
      })
      setSuccess(true)
      setTimeout(() => navigate('/bookings'), 2000)
    } catch (err) {
      alert('Failed to create booking')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-center">
        <div className="text-green-500 text-5xl mb-4">✓</div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          Booking confirmed!
        </h2>
        <p className="text-gray-500 text-sm">
          We will contact you shortly to confirm your appointment.
        </p>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        Book a repair
      </h1>
      <p className="text-gray-500 text-sm mb-6">
        Fill in the details and we'll come to you
      </p>

      <form onSubmit={handleSubmit}
        className="bg-white border border-gray-200
                   rounded-xl p-6 space-y-4">
        <div>
          <label className="text-sm font-medium text-gray-700
                             block mb-1">
            Device type
          </label>
          <select
            name="deviceType"
            value={form.deviceType}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg
                       px-4 py-2.5 text-sm focus:outline-none
                       focus:ring-2 focus:ring-blue-500">
            <option value="">Select device</option>
            <option>Laptop</option>
            <option>Desktop</option>
            <option>Printer</option>
            <option>Router / Networking</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700
                             block mb-1">
            Issue description
          </label>
          <textarea
            name="issueDescription"
            value={form.issueDescription}
            onChange={handleChange}
            required
            rows={3}
            placeholder="Describe the problem in detail..."
            className="w-full border border-gray-300 rounded-lg
                       px-4 py-2.5 text-sm focus:outline-none
                       focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700
                             block mb-1">
            Your address
          </label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            placeholder="Flat no, Area, Pune"
            className="w-full border border-gray-300 rounded-lg
                       px-4 py-2.5 text-sm focus:outline-none
                       focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700
                             block mb-1">
            Preferred date and time
          </label>
          <input
            type="datetime-local"
            name="preferredDate"
            value={form.preferredDate}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg
                       px-4 py-2.5 text-sm focus:outline-none
                       focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2.5
                     rounded-lg text-sm font-medium
                     hover:bg-blue-700 disabled:opacity-50">
          {loading ? 'Booking...' : 'Confirm booking'}
        </button>
      </form>
    </div>
  )
}