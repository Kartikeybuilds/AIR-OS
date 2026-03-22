import express from 'express';
import cors from 'cors';
import { 
  generateAQIData, 
  generatePrediction, 
  getSafetySuggestions, 
  getHistory, 
  getLeaderboard, 
  getUserProfile, 
  getImages,
  chatResponse,
  generateFutureData
} from './server/dataGenerator.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AIR OS Backend is running' });
});

app.get('/api/aqi', (req, res) => {
  const city = req.query.city || 'Global City';
  res.json(generateAQIData(city));
});

app.get('/api/prediction', (req, res) => {
  const city = req.query.city || 'Global City';
  res.json(generatePrediction(city));
});

app.get('/api/safety', (req, res) => {
  const aqi = parseInt(req.query.aqi) || 50;
  res.json(getSafetySuggestions(aqi));
});

app.get('/api/history', (req, res) => {
  const city = req.query.city || 'Global City';
  const date = req.query.date || new Date().toISOString().split('T')[0];
  res.json(getHistory(city, date));
});

app.get('/api/search', (req, res) => {
  const city = req.query.city;
  if (!city) {
    return res.status(400).json({ error: 'City is required' });
  }
  res.json(generateAQIData(city));
});

app.get('/api/leaderboard', (req, res) => {
  res.json(getLeaderboard());
});

app.get('/api/profile', (req, res) => {
  res.json(getUserProfile());
});

app.get('/api/images', (req, res) => {
  const aqi = parseInt(req.query.aqi) || 50;
  const city = req.query.city || 'Global City';
  res.json(getImages(aqi, city));
});

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required' });
  res.json(chatResponse(message));
});

app.get('/api/future', (req, res) => {
  const city = req.query.city || 'Global City';
  res.json(generateFutureData(city));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
