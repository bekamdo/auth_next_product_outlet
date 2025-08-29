import axios from 'axios'
import config from '#shared/config/app.config.js'

export const getUserById = async (userId) => {
  const response = await axios.get(`${config.USER_SERVICE_URL}/users/${userId}`)
  return response.data
}
