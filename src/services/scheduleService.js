import api from './api'

export const scheduleAPI = {
  getAvailability: async (date) => {
    return api.get('/schedule', { params: { date } })
  },
}

export const courtAPI = {
  getAll: async () => {
    return api.get('/courts')
  },

  update: async (id, data) => {
    return api.patch(`/courts/${id}`, data)
  },

  create: async (data) => {
    return api.post('/courts', data)
  },
}
