const app = require('./app');
const http = require('http');
const server = http.createServer(app);
const logger = require('./utils/logger.util');
const port = process.env.PORT || 5111;

server.listen(port, () => {
  if (process.env.NODE_ENV !== 'production') {
    console.log(`App listening on port ${port}`);
  }
})
process.on('unhandledRejection', (reason, promise) => {
  console.error('[UNHANDLED REJECTION]', reason);
  logger.error(`[UNHANDLED REJECTION] ${reason}`);
});

process.on('uncaughtException', (err) => {
  console.error('[UNCAUGHT EXCEPTION]', err);
  logger.error(`[UNCAUGHT EXCEPTION] ${err}`);
});