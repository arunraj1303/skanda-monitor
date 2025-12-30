import app from './app';
import connectDatabase from './config/database';
import { startCronJobs } from './services/cron.service';

const PORT = parseInt(process.env.PORT || '6200', 10);
const HOST = process.env.HOST || 'localhost';

// Connect to databases
connectDatabase()
  .then((_connections) => {
    // Start cron jobs
    startCronJobs();
    
    // Start server
    app.listen(PORT, HOST, () => {
      console.log(`
╔════════════════════════════════════════╗
║   Server is running successfully!     ║
╠════════════════════════════════════════╣
║   Environment: ${(process.env.NODE_ENV || 'development').padEnd(23)}║
║   Host: ${HOST.padEnd(30)}║
║   Port: ${PORT.toString().padEnd(30)}║
║   Databases: PostgreSQL + MariaDB      ║
╠════════════════════════════════════════╣
║   URL: http://${HOST}:${PORT.toString().padEnd(16)}║
║   Health: http://${HOST}:${PORT}/health   ║
╚════════════════════════════════════════╝
      `);
    });
  })
  .catch((error: Error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});
