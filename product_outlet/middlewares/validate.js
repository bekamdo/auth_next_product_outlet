// middlewares/validate.js

export default function validateBody(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: false })

    if (error) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.details.map(detail => detail.message)
      })
    }

    req.body = value
    next()
  }
}

export function validateQuery(schema) {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.query, { abortEarly: false })

    if (error) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: error.details.map(detail => detail.message)
      })
    }

    req.query = value
    next()
  }
}
