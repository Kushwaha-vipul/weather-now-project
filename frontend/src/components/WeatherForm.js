import React, { useState, useEffect, useRef } from 'react';
import '../styles/WeatherForm.css';
import { weatherCodeMap, getWeatherSearchQuery } from '../utils/weatherUtils';
import LoadingSpinner from './LoadingSpinner';
import axios from 'axios';
import { toast } from 'react-toastify';

const UNSPLASH_ACCESS_KEY = 'y_bjVAgabpZbtKJO08MCZbED8JGMXNhMAfq8A7aejCM';

function WeatherForm({ loggedIn }) {
  const [showInput, setShowInput] = useState(false);
  const [searchCity, setSearchCity] = useState('');
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bgImage, setBgImage] = useState(null);
  const [error, setError] = useState(null);
  const [animationStarted, setAnimationStarted] = useState(false);

  const [iconCorner, setIconCorner] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef(null);

  const [typedText, setTypedText] = useState('');
  const fullText = "Jammie enter the city name to know weather condition";

  useEffect(() => {
    if (showInput && !animationStarted) {
      if (typedText.length < fullText.length) {
        const timeout = setTimeout(() => {
          setTypedText(fullText.slice(0, typedText.length + 1));
        }, 65);
        return () => clearTimeout(timeout);
      } else {
        setAnimationStarted(true);
      }
    }

    if (!showInput || weather) {
      setTypedText('');
      setAnimationStarted(false);
    }
  }, [typedText, showInput, weather, fullText, animationStarted]);

  useEffect(() => {
    if (showInput && inputRef.current) inputRef.current.focus();
  }, [showInput]);

  useEffect(() => {
    if (!city) return;
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      setWeather(null);
      try {
        const response = await fetch(
          `http://localhost:5000/weather?city=${encodeURIComponent(city)}`
        );
        if (!response.ok) {
          const err = await response.json();
          throw new Error(err.error || 'Error fetching weather');
        }
        const data = await response.json();
        setWeather(data);
      } catch (err) {
        setError(err.message);
      }
      setLoading(false);
    };
    fetchWeather();
  }, [city]);

  useEffect(() => {
    if (!weather) {
      setBgImage(null);
      return;
    }
    const fetchBackground = async () => {
      const weatherInfo = weatherCodeMap[weather.weathercode];
      const query = getWeatherSearchQuery(weatherInfo, weather.city);
      try {
        const res = await axios.get(
          `https://api.unsplash.com/photos/random?query=${encodeURIComponent(
            query
          )}&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`
        );

        const imgUrl = res.data.urls.regular + "&w=1200&dpr=2";

        const img = new Image();
        img.src = imgUrl;
        img.onload = () => {
          setBgImage(imgUrl);
        };
      } catch {
        setBgImage(null);
      }
    };
    fetchBackground();
  }, [weather]);

  const handleOverlaySubmit = (e) => {
    e.preventDefault();
    if (!loggedIn) {
      toast.warning("You have to login first to search weather");
      return;
    }
    if (searchCity.trim() === '') return;

    setShowInput(false);
    setIsSearching(true);
    setCity(searchCity.trim());
    setSearchCity('');
  };

  const handleReSearchClick = () => {
    setWeather(null);
    setCity('');
    setTypedText('');
    setAnimationStarted(false);
    setShowInput(true);
    setIconCorner(false);
    setIsSearching(false);
  };

  useEffect(() => {
    if (weather) {
      setIsSearching(false);
      setIconCorner(false);
    }
  }, [weather]);

  const weatherInfo = weather ? weatherCodeMap[weather.weathercode] : null;

  return (
    <div
      className="weather-bg"
      style={{
        backgroundImage: bgImage
          ? `url(${bgImage})`
          : 'linear-gradient(to right, #74ebd5, #acb6e5)',
        transition: 'background-image 0.6s ease-in-out',
      }}
    >
      {!weather && !iconCorner && (
        <div
          className={`search-icon-hero ${showInput ? 'icon-small' : ''} ${isSearching ? 'searching' : ''}`}
          tabIndex={0}
          role="button"
          onClick={() => {
            setShowInput(true);
            setIconCorner(false);
          }}
          onKeyDown={e => { if (e.key === 'Enter') setShowInput(true); }}
          aria-label="Open city search"
        >
          <div className="search-icon-inner">
            <span
              role="img"
              aria-label="search"
              className={isSearching ? "wandering" : ""}
              style={{
                fontSize: showInput ? '70px' : '110px',
                cursor: 'pointer',
                filter: 'drop-shadow(0 2px 16px #222b)',
                transition: 'font-size 0.3s ease',
              }}
            >
              🔍
            </span>
          </div>
        </div>
      )}

      {showInput && (
        <div className="typewriter-text" style={{ position: "fixed", top: "60%", left: "50%", transform: "translate(-50%, -50%)" }}>
          {typedText}
          <span className="typewriter-cursor">
            {typedText.length < fullText.length ? "|" : ""}
          </span>
        </div>
      )}

      <div className="weather-overlay">
        {iconCorner && (
          <div className="search-icon-corner-anim">
            <span role="img" aria-label="search" style={{ fontSize: 55 }}>🔍</span>
          </div>
        )}

        {showInput && (
          <form className="search-form-overlay patla" onSubmit={handleOverlaySubmit}>
            <input
              ref={inputRef}
              className="overlay-input patla-input"
              value={searchCity}
              type="text"
              spellCheck={false}
              autoComplete="off"
              onChange={e => setSearchCity(e.target.value)}
              placeholder="enter"
              style={{ color: "#111", border: "1.5px solid #111", fontWeight: 400 }}
            />
          </form>
        )}

        {loading && <LoadingSpinner />}
        {error && <p className="error">{error}</p>}

        {weather && !showInput && (
          <div className="weather-info output-lux">
            <div className="output-content">
              <div className="lux-city">{weather.city}</div>
              <div className="lux-degree">{weather.temperature}°</div>
              <div className="lux-desc">{weatherInfo ? weatherInfo.text : 'Unknown'}</div>
              <div className="lux-metrics">
                <div className="metric-item">
                  <div className="metric-value">
                    <span role="img" aria-label="wind">💨</span> {weather.windspeed} km/h
                  </div>
                  <div className="metric-label">Wind Speed</div>
                </div>
                <div className="metric-item">
                  <div className="metric-value">
                    <span role="img" aria-label="humidity">💧</span> {weather.humidity}%
                  </div>
                  <div className="metric-label">Humidity</div>
                </div>
              </div>

              <button
                className="re-search-btn lux-res"
                onClick={handleReSearchClick}
                title="Search for another city"
              >
                <span role="img" aria-label="search" style={{ fontSize: 28 }}>🔍</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default WeatherForm;
