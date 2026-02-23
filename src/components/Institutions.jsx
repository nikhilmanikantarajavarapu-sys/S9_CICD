import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../components/styles.css"

const Institutions = () => {
  const [city, setCity] = useState("");
  const [inputCity, setInputCity] = useState("");
  const [universities, setUniversities] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Database of famous universities in popular cities
  const universitiesDatabase = {
    "new york": {
      city: "New York",
      universities: [
        { name: "Columbia University", emoji: "🎓", description: "Ivy League research university founded in 1754, located in Manhattan" },
        { name: "New York University (NYU)", emoji: "🎓", description: "Major private research university in Greenwich Village with global network" },
        { name: "City University of New York (CUNY)", emoji: "🎓", description: "Public university system with multiple campuses across New York" }
      ]
    },
    "paris": {
      city: "Paris",
      universities: [
        { name: "Sorbonne University", emoji: "🎓", description: "One of Europe's oldest universities founded in 1257, historic institution" },
        { name: "PSL Research University", emoji: "🎓", description: "Prestigious research university comprising top academic institutions" },
        { name: "Pierre and Marie Curie University", emoji: "🎓", description: "Leading science and engineering university in Paris" }
      ]
    },
    "tokyo": {
      city: "Tokyo",
      universities: [
        { name: "University of Tokyo", emoji: "🎓", description: "Japan's top-ranked university, leader in research and education" },
        { name: "Waseda University", emoji: "🎓", description: "Premier private research university with strong international reputation" },
        { name: "Tokyo Institute of Technology", emoji: "🎓", description: "Leading technology and engineering university in Japan" }
      ]
    },
    "london": {
      city: "London",
      universities: [
        { name: "University of London", emoji: "🎓", description: "Historic federal university with multiple colleges and institutions" },
        { name: "London School of Economics", emoji: "🎓", description: "Prestigious institution specializing in social sciences and economics" },
        { name: "Imperial College London", emoji: "🎓", description: "Leading science, technology, engineering, and medicine university" }
      ]
    },
    "new delhi": {
      city: "New Delhi",
      universities: [
        { name: "Delhi University", emoji: "🎓", description: "Prestigious central university with multiple colleges and strong academics" },
        { name: "Jawaharlal Nehru University", emoji: "🎓", description: "Leading research university known for social sciences and innovation" },
        { name: "Indian Institute of Technology Delhi", emoji: "🎓", description: "Top-ranked engineering and technology university in India" }
      ]
    },

    "singapore": {
      city: "Singapore",
      universities: [
        { name: "National University of Singapore", emoji: "🎓", description: "Asia-Pacific's leading research university with global reputation" },
        { name: "Nanyang Technological University", emoji: "🎓", description: "World-class research university focusing on technology and innovation" },
        { name: "Singapore Management University", emoji: "🎓", description: "Leading business and management university in Asia" }
      ]
    },
    "sydney": {
      city: "Sydney",
      universities: [
        { name: "University of Sydney", emoji: "🎓", description: "Australia's first university founded in 1850, leading research institution" },
        { name: "University of New South Wales", emoji: "🎓", description: "One of Australia's most prestigious universities with strong research programs" },
        { name: "Macquarie University", emoji: "🎓", description: "Leading university in Sydney with strong focus on innovation and research" }
      ]
    },
    "dubai": {
      city: "Dubai",
      universities: [
        { name: "American University in Dubai", emoji: "🎓", description: "Private research university with American curriculum and standards" },
        { name: "University of Dubai", emoji: "🎓", description: "Leading higher education institution in Dubai with diverse programs" },
        { name: "Middlesex University Dubai", emoji: "🎓", description: "International university offering UK-accredited degree programs" }
      ]
    },
    "bangkok": {
      city: "Bangkok",
      universities: [
        { name: "Chulalongkorn University", emoji: "🎓", description: "Thailand's leading national research university with excellence in education" },
        { name: "Thammasat University", emoji: "🎓", description: "Premier public university known for social sciences and liberal arts" },
        { name: "King Mongkut's University of Technology", emoji: "🎓", description: "Leading technology and engineering university in Thailand" }
      ]
    }
  };

  const fetchUniversities = (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError("");

    // Simulate API call with timeout
    setTimeout(() => {
      const cityKey = cityName.toLowerCase();
      const foundUniversities = universitiesDatabase[cityKey];

      if (foundUniversities) {
        setUniversities(foundUniversities);
        setCity(foundUniversities.city);
        setError("");
      } else {
        setError(`Sorry, we don't have university data for "${cityName}" yet. Try searching for: New York, Paris, Tokyo, London, New Delhi, Singapore, Sydney, Dubai, or Bangkok.`);
        setUniversities(null);
      }
      setLoading(false);
    }, 500);
  };

  const handleSearch = () => {
    if (inputCity.trim()) {
      fetchUniversities(inputCity);
      setInputCity("");
    }
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-brand">Universities</div>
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
        background: 'linear-gradient(135deg, #9b59b6 0%, #3498db 100%)',
        padding: '4rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.8em' }}>Famous Universities</h1>
        <p style={{ margin: '0', fontSize: '1.1em', opacity: 0.95, color: '#f0f0f0' }}>Search for a city and discover its renowned universities</p>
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
              placeholder="Enter city name (e.g., New York, Paris, Tokyo)"
              value={inputCity}
              onChange={(e) => setInputCity(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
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
              onClick={handleSearch}
              className="btn-primary"
              style={{ margin: 0 }}
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Universities Display */}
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
              maxWidth: '600px',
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

          {!loading && !error && universities && (
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
              <div className="feature-card" style={{ 
                textAlign: 'center',
                marginBottom: '2rem'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎓</div>
                <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '2.4em' }}>
                  Universities in {city}
                </h2>
              </div>

              <div style={{ 
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '1.5rem'
              }}>
                {universities.universities.map((university, index) => (
                  <div key={index} className="feature-card" style={{
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1.5rem'
                  }}>
                    <div style={{ fontSize: '2.5rem', minWidth: '60px', marginTop: '0.5rem' }}>
                      {university.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.4em', color: 'var(--text-dark)' }}>
                        {university.name}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.95em', color: 'var(--text-light)', lineHeight: '1.6' }}>
                        {university.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && !error && !universities && (
            <div className="feature-card" style={{ 
              maxWidth: '500px',
              margin: '0 auto',
              textAlign: 'center'
            }}>
              <p style={{ margin: 0, fontSize: '1.1em', color: 'var(--text-light)' }}>
                Search for a city to discover its famous universities!
              </p>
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

export default Institutions;
