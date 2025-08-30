import fetch from 'node-fetch';
import { getCoordinates } from '../utils/geocode.mjs';

export async function getWeatherByCity(req, res) {
  const city = req.query.city;
  if (!city) {
    return res.status(400).json({ error: 'City parameter is required' });
  }

  try {
    const coords = await getCoordinates(city);

    const weatherResponse = await fetch(
  `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`
);


    const weatherData = await weatherResponse.json();

    if (!weatherData.current_weather) {
      return res.status(500).json({ error: 'Weather data not found' });
    }
const humidityArray = weatherData.hourly?.relativehumidity_2m || [];
const timeArray = weatherData.hourly?.time || [];
const currentTime = weatherData.current_weather.time;
const index = timeArray.indexOf(currentTime);
const currentHumidity = index !== -1 ? humidityArray[index] : null;

res.json({
  city,
  latitude: coords.lat,
  longitude: coords.lon,
  temperature: weatherData.current_weather.temperature,
  windspeed: weatherData.current_weather.windspeed,
  weathercode: weatherData.current_weather.weathercode,
  humidity: currentHumidity
});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
