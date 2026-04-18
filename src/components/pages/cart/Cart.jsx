import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  getCart, removeFromCart, updateCartItem
} from '../../../api/cartApi'
import { initiateOrder } from '../../../api/orderApi'

export default function Cart() {
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [address, setAddress] = useState('')
  const [ordering, setOrdering] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      const res = await getCart()
      setCart(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = async (id) => {
    await removeFromCart(id)
    fetchCart()
  }

  const handleQuantityChange = async (id, qty) => {
    if (qty < 1) return
    await updateCartItem(id, qty)
    fetchCart()
  }

  const total = cart.reduce((sum, item) => sum + item.subtotal, 0)

  const handleOrder = async () => {
    if (!address.trim()) {
      alert('Please enter delivery address')
      return
    }
    setOrdering(true)
    try {
      const res = await initiateOrder({ address })
      navigate('/orders/checkout', {
        state: {
          razorpayOrderId: res.data.razorpayOrderId,
          amount: res.data.amount,
          orderId: res.data.orderId,
        }
      })
    } catch (err) {
      alert('Failed to initiate order')
    } finally {
      setOrdering(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <p className="text-gray-500">Loading cart...</p>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p className="text-gray-500 text-lg mb-4">
          Your cart is empty
        </p>
        <button
          onClick={() => navigate('/products')}
          className="bg-blue-600 text-white px-6 py-2.5
                     rounded-lg text-sm font-medium
                     hover:bg-blue-700">
          Browse products
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Your cart
      </h1>

      <div className="space-y-4 mb-8">
        {cart.map((item) => (
          <div key={item.id}
            className="bg-white border border-gray-200
                       rounded-xl p-4 flex items-center
                       justify-between gap-4">
            <div className="flex-1">
              <p className="font-semibold text-gray-800 text-sm">
                {item.productName}
              </p>
              <p className="text-gray-500 text-sm">
                ₹{item.price.toLocaleString()} each
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  handleQuantityChange(item.id, item.quantity - 1)}
                className="w-8 h-8 border border-gray-300
                           rounded-lg text-gray-600
                           hover:bg-gray-50 text-sm font-medium">
                -
              </button>
              <span className="w-8 text-center text-sm
                               font-medium">
                {item.quantity}
              </span>
              <button
                onClick={() =>
                  handleQuantityChange(item.id, item.quantity + 1)}
                className="w-8 h-8 border border-gray-300
                           rounded-lg text-gray-600
                           hover:bg-gray-50 text-sm font-medium">
                +
              </button>
            </div>

            <p className="font-bold text-gray-800 w-24
                          text-right text-sm">
              ₹{item.subtotal.toLocaleString()}
            </p>

            <button
              onClick={() => handleRemove(item.id)}
              className="text-red-500 hover:text-red-700
                         text-sm font-medium">
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200
                      rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600 font-medium">Total</span>
          <span className="text-2xl font-bold text-gray-800">
            ₹{total.toLocaleString()}
          </span>
        </div>

        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700
                             block mb-1">
            Delivery address
          </label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your full address"
            className="w-full border border-gray-300 rounded-lg
                       px-4 py-2.5 text-sm focus:outline-none
                       focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleOrder}
          disabled={ordering}
          className="w-full bg-blue-600 text-white py-3
                     rounded-lg font-medium hover:bg-blue-700
                     disabled:opacity-50 transition-colors">
          {ordering ? 'Processing...' : 'Place order'}
        </button>
      </div>
    </div>
  )
}