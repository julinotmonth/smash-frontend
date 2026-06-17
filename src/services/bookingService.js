import api from './api'

export const bookingAPI = {
  create: async (data) => {
    // data is FormData (includes paymentProof file)
    return api.post('/bookings', data, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },

  getMyBookings: async (params) => {
    return api.get('/bookings/my', { params })
  },

  getAll: async (params) => {
    return api.get('/bookings', { params })
  },

  getById: async (id) => {
    return api.get(`/bookings/${id}`)
  },

  confirm: async (id) => {
    return api.patch(`/bookings/${id}/confirm`)
  },

  reject: async (id) => {
    return api.patch(`/bookings/${id}/reject`)
  },

  cancel: async (id) => {
    return api.patch(`/bookings/${id}/cancel`)
  },
}
