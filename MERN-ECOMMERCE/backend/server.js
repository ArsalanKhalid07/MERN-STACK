import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('api is running');
});

connectDB();

app.listen(process.env.PORT || 5002, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

