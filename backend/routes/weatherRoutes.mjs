import express from 'express';
import { getWeatherByCity } from '../controllers/weatherController.mjs';

const router = express.Router();
router.get('/weather', getWeatherByCity);

export default router;
