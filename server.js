import express from 'express';
import dotenv from 'dotenv';
import './db/connection.js';
import bookRouter from './routes/bookRoutes.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3002;

app.use(express.json());
app.use('/api/books', bookRouter);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});

