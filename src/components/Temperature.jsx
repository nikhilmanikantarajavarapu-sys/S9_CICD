import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css"

const Temperature = () => {
  const [temp, setTemp] = useState(null);
  const [city, setCity] = useState("New York");
  const [inputCity, setInputCity] = useState("");
  const [weatherCode, setWeatherCode] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = (cityName) => {
    if (!cityName) return;
    setLoading(true);

    axios
      .get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: cityName, count: 1 },
      })
      .then((res) => {
        if (!res.data.results) return;
        const { latitude, longitude } = res.data.results[0];

        return axios.get("https://api.open-meteo.com/v1/forecast", {
          params: {
            latitude,
            longitude,
            current_weather: true,
          },
        });
      })
      .then((res) => {
        if (!res) return;
        setTemp(res.data.current_weather.temperature);
        setCity(cityName);
        setWeatherCode(res.data.current_weather.weathercode);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const getWeatherIcon = () => {
    if (weatherCode === null) return "🌍";
    if (weatherCode === 0) return "☀️";
    if (weatherCode >= 1 && weatherCode <= 3) return "☁️";
    if (weatherCode >= 45 && weatherCode <= 67) return "🌧️";
    if (weatherCode >= 71 && weatherCode <= 77) return "❄️";
    return "🌡️";
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-brand">Weather</div>
        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/temperature">Weather</Link></li>
          <li><Link to="/population">Population</Link></li>
          <li><Link to="/food">Food</Link></li>
          <li><Link to="/institutions">Universities</Link></li>
        </ul>
      </nav>

      {/* Weather Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '4rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.8em' }}>Weather Forecast</h1>
        <p style={{ margin: '0', fontSize: '1.1em', opacity: 0.95, color: '#f0f0f0' }}>Get real-time weather data for any city</p>
      </section>

      {/* Search Section */}
      <section style={{ 
        padding: '3rem 2rem',
        background: 'var(--bg-light)',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '2rem' }}>
            <input
              type="text"
              placeholder="Enter city name (e.g., London, Tokyo)"
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && fetchWeather(inputCity)}
              style={{
                flex: 1,
                padding: '0.8rem 1rem',
                fontSize: '1em',
                border: '2px solid var(--primary-color)',
                borderRadius: '6px',
                fontFamily: 'inherit',
              }}
            />
            <button
              onClick={() => fetchWeather(inputCity)}
              className="btn-primary"
              style={{ margin: 0 }}
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Weather Display */}
      <section style={{ 
        padding: '3rem 2rem',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="container">
          <div className="feature-card" style={{ 
            maxWidth: '500px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <div style={{ 
              fontSize: '5rem',
              marginBottom: '1.5rem'
            }}>
              {getWeatherIcon()}
            </div>
            <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '2.4em' }}>
              {loading ? 'Loading...' : temp !== null ? `${temp}°C` : 'No data'}
            </h2>
            <p style={{ margin: '0.5rem 0 0 0', fontSize: '1.1em' }}>
              Current temperature in <strong>{city}</strong>
            </p>
            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #eee' }}>
              <p style={{ margin: '0', fontSize: '0.95em', color: 'var(--text-light)' }}>
                {weatherCode === null && 'Enter a city name to get started'}
                {weatherCode === 0 && 'Clear sky - Perfect day!'}
                {weatherCode >= 1 && weatherCode <= 3 && 'Partly cloudy'}
                {weatherCode >= 45 && weatherCode <= 67 && 'Rainy conditions'}
                {weatherCode >= 71 && weatherCode <= 77 && 'Snowy conditions'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        background: 'var(--bg-white)',
        padding: '2rem',
        textAlign: 'center',
        borderTop: '1px solid #eee',
        color: 'var(--text-light)'
      }}>
        <p style={{ margin: '0' }}>Weather data provided by Open-Meteo API</p>
      </footer>
    </>
  );
};

export default Temperature;
