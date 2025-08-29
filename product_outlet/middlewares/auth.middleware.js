import jwt from 'jsonwebtoken'
import config from '#shared/config/app.config.js'
import CustomError from '#shared/errors/custom.error.js'

export default function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) {
    return next(new CustomError('No token provided', 401))
  }

  try {
    const decoded = jwt.verify(token, config.JWT_SECRET)
    req.user = decoded
    next()
  } catch (err) {
    next(new CustomError('Invalid token', 403))
  }
}
