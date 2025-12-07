import express from 'express';
import { connectDB } from './config/database.js';
import restaurantRoutes from './routes/restaurant.js';
import eventsRoutes from './routes/events.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/restaurant', restaurantRoutes);
app.use('/api/events', eventsRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'MongoDB Lab 12 API' });
});

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

