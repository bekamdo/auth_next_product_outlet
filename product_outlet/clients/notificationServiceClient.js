import axios from 'axios'
import config from '#shared/config/app.config.js'

const notify = async (payload) => {
  return axios.post(`${config.NOTIFICATION_SERVICE_URL}/send`, payload)
}

export default notify
