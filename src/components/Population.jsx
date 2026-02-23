import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css"

const Population = () => {
  const [city, setCity] = useState("New York");
  const [inputCity, setInputCity] = useState("");
  const [cityData, setCityData] = useState(null);
  const [citiesList, setCitiesList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCityPopulation = async (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError("");
    setCitiesList([]);

    try {
      // First, get city coordinates using Open-Meteo API
      const geoRes = await axios.get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { 
          name: cityName, 
          count: 10,
          language: "en"
        },
      });

      if (!geoRes.data.results || geoRes.data.results.length === 0) {
        setError("City not found. Please try another search.");
        setLoading(false);
        return;
      }

      // Process results
      const results = geoRes.data.results.map((item) => ({
        name: item.name,
        country: item.country,
        admin1: item.admin1 || "",
        latitude: item.latitude,
        longitude: item.longitude,
        population: item.population || 0,
        timezone: item.timezone,
      }));

      setCitiesList(results);
      
      // Set the first result as default
      if (results.length > 0) {
        setCityData(results[0]);
        setCity(results[0].name);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching city data:", err);
      setError("Failed to fetch data. Please try again.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCityPopulation(city);
  }, []);

  const formatNumber = (num) => {
    return num ? num.toLocaleString() : "N/A";
  };

  const selectCity = (selectedCity) => {
    setCityData(selectedCity);
    setCity(selectedCity.name);
    setCitiesList([]);
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-brand">Population</div>
        <ul className="navbar-menu">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/temperature">Weather</Link></li>
          <li><Link to="/population">Population</Link></li>
          <li><Link to="/food">Food</Link></li>
          <li><Link to="/institutions">Universities</Link></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section style={{ 
        background: 'linear-gradient(135deg, #1abc9c 0%, #0088cc 100%)',
        padding: '4rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.8em' }}>City Population</h1>
        <p style={{ margin: '0', fontSize: '1.1em', opacity: 0.95, color: '#f0f0f0' }}>Search for cities and discover their population statistics</p>
      </section>

      {/* Search Section */}
      <section style={{ 
        padding: '3rem 2rem',
        background: 'var(--bg-light)',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '2rem', position: 'relative' }}>
            <input
              type="text"
              placeholder="Enter city name (e.g., London, Tokyo, Paris, Mumbai)"
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && fetchCityPopulation(inputCity)}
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
              onClick={() => fetchCityPopulation(inputCity)}
              className="btn-primary"
              style={{ margin: 0 }}
            >
              Search
            </button>
          </div>

          {/* Cities List Dropdown */}
          {citiesList.length > 0 && (
            <div style={{
              background: 'var(--bg-white)',
              borderRadius: '6px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
              maxHeight: '400px',
              overflowY: 'auto',
              marginBottom: '2rem'
            }}>
              <p style={{ padding: '1rem', margin: 0, fontWeight: '600', color: 'var(--text-light)', textAlign: 'left' }}>
                Found {citiesList.length} cities:
              </p>
              {citiesList.map((item, index) => (
                <div
                  key={index}
                  onClick={() => selectCity(item)}
                  style={{
                    padding: '1rem 1.5rem',
                    borderTop: '1px solid #eee',
                    cursor: 'pointer',
                    transition: 'background 0.2s ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-light)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                >
                  <strong style={{ color: 'var(--primary-color)' }}>{item.name}</strong>
                  <p style={{ margin: '0.3rem 0 0 0', fontSize: '0.9em', color: 'var(--text-light)' }}>
                    {item.admin1 && `${item.admin1}, `}{item.country}
                    {item.population && ` • Population: ${formatNumber(item.population)}`}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Population Display */}
      <section style={{ 
        padding: '3rem 2rem',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div className="container">
          {error && (
            <div className="feature-card" style={{ 
              maxWidth: '500px',
              margin: '0 auto',
              textAlign: 'center',
              background: '#fee',
              borderLeft: '4px solid #c00'
            }}>
              <p style={{ color: '#c00', margin: 0 }}>⚠️ {error}</p>
            </div>
          )}

          {loading && (
            <div className="feature-card" style={{ 
              maxWidth: '500px',
              margin: '0 auto',
              textAlign: 'center'
            }}>
              <p style={{ margin: 0, fontSize: '1.2em' }}>Loading...</p>
            </div>
          )}

          {!loading && !error && cityData && (
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="feature-card" style={{ 
                textAlign: 'center',
                marginBottom: '2rem'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🏙️</div>
                <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '2.4em' }}>
                  {cityData.name}
                </h2>
                <p style={{ margin: '0.5rem 0 0 0', fontSize: '1.1em', color: 'var(--text-light)' }}>
                  {cityData.admin1 && `${cityData.admin1}, `}{cityData.country}
                </p>
              </div>

              <div style={{ 
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '1.5rem'
              }}>
                {/* Population Card */}
                <div className="feature-card">
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👥</div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1em', color: 'var(--text-light)' }}>Population</h3>
                  <p style={{ margin: 0, fontSize: '1.8em', fontWeight: '600', color: 'var(--primary-color)' }}>
                    {cityData.population ? formatNumber(cityData.population) : "Data not available"}
                  </p>
                </div>

                {/* Country Card */}
                <div className="feature-card">
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌍</div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1em', color: 'var(--text-light)' }}>Country</h3>
                  <p style={{ margin: 0, fontSize: '1.5em', fontWeight: '600', color: 'var(--text-dark)' }}>
                    {cityData.country}
                  </p>
                </div>

                {/* Region/State Card */}
                <div className="feature-card">
                  <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📍</div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1em', color: 'var(--text-light)' }}>Region/State</h3>
                  <p style={{ margin: 0, fontSize: '1.5em', fontWeight: '600', color: 'var(--text-dark)' }}>
                    {cityData.admin1 || "N/A"}
                  </p>
                </div>
              </div>
            </div>
          )}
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
      </footer>
    </>
  );
};

export default Population;
