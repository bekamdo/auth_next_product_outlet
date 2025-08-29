import express from 'express'
import cors from 'cors'
import errorHandler from '../middlewares/errorHandler.js'
import 'express-async-errors'

import sequelize from '../bootstrap/db.connection.js'
import redisClient from '../bootstrap/redis.connection.js'

// Routers
import productRoutes from './modules/product/api/v1/routers/productRouter.js'
import productCategoryRoutes from './modules/product/api/v1/routers/productCategoryRouter.js'
import productIntegratedRouter from './modules/product/api/v1/routers/productIntegratedRouter.js'
import outletRouter from "./modules/outlet/api/v1/routers/outletRouter.js";
import outletProductAvailabilityRouter from "./modules/outlet/api/v1/routers/outletProductAvailabilityRouter.js";
import outletIntegratedRouter from "./modules/outlet/api/v1/routers/outletIntegratedRouter.js";


const app = express()

// Middlewares
app.use(cors())
app.use(express.json())

// Health Check Route
app.get('/health', async (_req, res) => {
  const redisConnected = redisClient?.isOpen

  try {
    await sequelize.authenticate()
    res.json({
      status: 'OK',
      redis: redisConnected ? 'connected' : 'disconnected',
      db: 'connected'
    })
  } catch (err) {
    res.status(500).json({
      status: 'FAIL',
      redis: redisConnected ? 'connected' : 'disconnected',
      db: 'disconnected'
    })
  }
})

// Routes
app.use('/api/v1/products', productRoutes)
app.use('/api/v1/product-categories', productCategoryRoutes)
app.use('/api/v1/map', outletRouter);

// ✅ Mount outlet-product-availability
app.use('/api/v1/map/outlet-product-availability', outletProductAvailabilityRouter);

// ✅ Mount integrated services (recommended)
app.use('/api/v1/products-integrated', productIntegratedRouter);
app.use('/api/v1/outlets-integrated', outletIntegratedRouter);


// Error Handling Middleware
app.use(errorHandler)

export default app
