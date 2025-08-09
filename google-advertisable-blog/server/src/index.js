import dotenv from 'dotenv';
import http from 'http';
import { connectToDatabase } from './config/db.js';
import { createApp } from './app.js';

dotenv.config();

async function startServer() {
  const port = process.env.PORT ? Number(process.env.PORT) : 5000;
  await connectToDatabase();
  const app = createApp();
  const server = http.createServer(app);
  server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server is running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Failed to start server:', error);
  process.exit(1);
});