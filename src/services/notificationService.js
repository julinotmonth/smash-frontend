import api from './api'

export const notificationAPI = {
  get: async (role) => {
    return api.get('/notifications')
  },

  markAsRead: async (role, id) => {
    return api.patch(`/notifications/${id}/read`)
  },

  markAllAsRead: async (role) => {
    return api.patch('/notifications/read-all')
  },
}
