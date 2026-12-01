const app = require('./app');
const { port } = require('./config/env');
const { connectDatabase, closeDatabase } = require('./database/mongo');
const dns = require('node:dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const server = app.listen(port, () => {
  console.log('Blood Doner', port);
});

connectDatabase()
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((error) => {
    console.error('MongoDB initial connection failed:', error.message);
  });

let isShuttingDown = false;

async function shutdown() {
  if (isShuttingDown) {
    return;
  }

  isShuttingDown = true;

  server.close(async () => {
    await closeDatabase();
    process.exit(0);
  });

  setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
