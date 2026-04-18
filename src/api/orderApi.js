import api from './axios'

export const initiateOrder = (data) => api.post('/orders/initiate', data)
export const verifyPayment = (data) =>
  api.post('/orders/verify-payment', data)
export const getMyOrders = () => api.get('/orders/my-orders')