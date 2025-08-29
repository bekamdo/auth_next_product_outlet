import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import redisClient from "../bootstrap/redis.connection.js";
import sequelize from '../bootstrap/db.connection.js';

import './modules/product/models/index.js';
import './modules/outlet/models/index.js';

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.sync({ alter: true }); // auto-create tables if not exist
    console.log('✅ Database synced successfully.');

    const server = app.listen(PORT, () => {
      console.log(`🚀 Product Service running at http://localhost:${PORT}`);
    });

    // Graceful shutdown
    const shutdown = async () => {
      console.log('\n🧹 Shutting down gracefully...');
      try {
        await redisClient.quit();
        await sequelize.close();
        server.close(() => {
          console.log('✅ Closed out remaining connections.');
          process.exit(0);
        });
      } catch (err) {
        console.error('❌ Error during shutdown:', err);
        process.exit(1);
      }
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('❌ Error starting server:', err);
    process.exit(1);
  }
};

startServer();
