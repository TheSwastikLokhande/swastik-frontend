import { useEffect, useState } from 'react'
import { getMyOrders } from '../../../api/orderApi'

export default function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await getMyOrders()
        setOrders(res.data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <p className="text-gray-500">Loading orders...</p>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p className="text-gray-500 text-lg">No orders yet</p>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        My orders
      </h1>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id}
            className="bg-white border border-gray-200
                       rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-semibold text-gray-800">
                  Order #{order.id}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(order.createdAt)
                    .toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                </p>
              </div>
              <div className="text-right">
                <span className={`text-xs font-medium px-3 py-1
                                  rounded-full
                                  ${order.status === 'PAID'
                                    ? 'bg-green-100 text-green-700'
                                    : order.status === 'DELIVERED'
                                    ? 'bg-blue-100 text-blue-700'
                                    : order.status === 'CANCELLED'
                                    ? 'bg-red-100 text-red-700'
                                    : 'bg-yellow-100 text-yellow-700'
                                  }`}>
                  {order.status}
                </span>
                <p className="text-lg font-bold text-gray-800 mt-1">
                  ₹{order.totalAmount.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4
                            space-y-2">
              {order.items.map((item) => (
                <div key={item.id}
                  className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    {item.productName} × {item.quantity}
                  </span>
                  <span className="text-gray-800 font-medium">
                    ₹{item.subtotal.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 mt-3">
              <p className="text-xs text-gray-500">
                Delivery to: {order.address}
              </p>
              {order.paymentId && (
                <p className="text-xs text-gray-400 mt-1">
                  Payment ID: {order.paymentId}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}