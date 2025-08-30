import express from 'express';
import cors from 'cors';
import weatherRoutes from './routes/weatherRoutes.mjs';
import authRoutes from './routes/authRoutes.mjs';
import { authenticateToken } from './middleware/authMiddleware.mjs';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/auth', authRoutes);

app.get('/protected', authenticateToken, (req, res) => {
  res.json({ message: `Hello ${req.user.username}, this is protected data.` });
});

app.get('/', (req, res) => {
  res.send('Weather Now Backend is running');
});

app.use('/', weatherRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
