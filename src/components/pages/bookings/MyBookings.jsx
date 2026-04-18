import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getMyBookings } from '../../../api/bookingApi'

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getMyBookings()
        setBookings(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const statusColor = (status) => {
    switch (status) {
      case 'CONFIRMED': return 'bg-blue-100 text-blue-700'
      case 'COMPLETED': return 'bg-green-100 text-green-700'
      case 'CANCELLED': return 'bg-red-100 text-red-700'
      default: return 'bg-yellow-100 text-yellow-700'
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <p className="text-gray-500">Loading bookings...</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          My bookings
        </h1>
        <button
          onClick={() => navigate('/bookings/new')}
          className="bg-blue-600 text-white px-4 py-2
                     rounded-lg text-sm font-medium
                     hover:bg-blue-700">
          New booking
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-500 mb-4">No bookings yet</p>
          <button
            onClick={() => navigate('/bookings/new')}
            className="bg-blue-600 text-white px-6 py-2.5
                       rounded-lg text-sm font-medium
                       hover:bg-blue-700">
            Book a repair
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id}
              className="bg-white border border-gray-200
                         rounded-xl p-6">
              <div className="flex items-start
                              justify-between mb-3">
                <div>
                  <p className="font-semibold text-gray-800">
                    {booking.deviceType} repair
                  </p>
                  <p className="text-sm text-gray-500 mt-0.5">
                    Booking #{booking.id}
                  </p>
                </div>
                <span className={`text-xs font-medium px-3 py-1
                                  rounded-full
                                  ${statusColor(booking.status)}`}>
                  {booking.status}
                </span>
              </div>

              <p className="text-sm text-gray-600 mb-3">
                {booking.issueDescription}
              </p>

              <div className="grid grid-cols-2 gap-3
                              text-sm text-gray-500">
                <div>
                  <span className="font-medium text-gray-700">
                    Address:
                  </span>{' '}
                  {booking.address}
                </div>
                <div>
                  <span className="font-medium text-gray-700">
                    Preferred date:
                  </span>{' '}
                  {new Date(booking.preferredDate)
                    .toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                </div>
                {booking.charge && (
                  <div>
                    <span className="font-medium text-gray-700">
                      Charge:
                    </span>{' '}
                    ₹{booking.charge.toLocaleString()}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}