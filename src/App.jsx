import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/layout/Navbar.jsx'
import PrivateRoute from './components/common/PrivateRoute'
import Login from './components/pages/auth/Login'
import Register from './components/pages/auth/Register'
import Products from './components/pages/products/Products'
import Cart from './components/pages/cart/Cart'
import NewBooking from './components/pages/bookings/NewBooking'
import MyBookings from './components/pages/bookings/MyBookings'
import MyOrders from './components/pages/orders/MyOrders'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={
            <PrivateRoute><Cart /></PrivateRoute>
          } />
          <Route path="/orders" element={
            <PrivateRoute><MyOrders /></PrivateRoute>
          } />
          <Route path="/bookings/new" element={
            <PrivateRoute><NewBooking /></PrivateRoute>
          } />
          <Route path="/bookings" element={
            <PrivateRoute><MyBookings /></PrivateRoute>
          } />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}