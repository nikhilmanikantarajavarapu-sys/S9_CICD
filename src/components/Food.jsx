import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../components/styles.css"

const Food = () => {
  const [city, setCity] = useState("New York");
  const [inputCity, setInputCity] = useState("");
  const [foodData, setFoodData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Database of famous foods in popular cities
  const foodDatabase = {
    "new york": {
      city: "New York",
      country: "USA",
      foods: [
        { name: "New York Pizza", emoji: "🍕", description: "Classic thin-crust pizza with cheese and toppings" },
        { name: "Hot Dog", emoji: "🌭", description: "Famous street food, especially from iconic vendors" },
        { name: "Bagels", emoji: "🥯", description: "Traditional Jewish pastry with cream cheese" },
        { name: "Cheesecake", emoji: "🍰", description: "New York style cheesecake, rich and creamy" },
        { name: "Pastrami Sandwich", emoji: "🥪", description: "Piled high cured beef on rye bread" }
      ]
    },
    "paris": {
      city: "Paris",
      country: "France",
      foods: [
        { name: "Croissant", emoji: "🥐", description: "Buttery, flaky French pastry" },
        { name: "Baguette", emoji: "🥖", description: "Traditional French bread" },
        { name: "Macarons", emoji: "🍪", description: "Colorful almond meringue cookies" },
        { name: "Escargot", emoji: "🐌", description: "Snails cooked in garlic butter" },
        { name: "Crêpes", emoji: "🥞", description: "Thin sweet or savory pancakes" }
      ]
    },
    "tokyo": {
      city: "Tokyo",
      country: "Japan",
      foods: [
        { name: "Sushi", emoji: "🍣", description: "Raw fish with rice and seaweed" },
        { name: "Ramen", emoji: "🍜", description: "Noodle soup with various toppings" },
        { name: "Tempura", emoji: "🍤", description: "Lightly battered and fried vegetables and seafood" },
        { name: "Tonkatsu", emoji: "🍖", description: "Breaded and fried pork cutlet" },
        { name: "Takoyaki", emoji: "🧆", description: "Octopus-filled battered balls" }
      ]
    },
    "london": {
      city: "London",
      country: "UK",
      foods: [
        { name: "Fish and Chips", emoji: "🐟", description: "Battered fish with fried potatoes" },
        { name: "Sunday Roast", emoji: "🥩", description: "Traditional roasted meat with vegetables" },
        { name: "Shepherd's Pie", emoji: "🥧", description: "Ground meat with mashed potato topping" },
        { name: "Beans on Toast", emoji: "🍞", description: "Baked beans on toasted bread" },
        { name: "Tea and Scones", emoji: "☕", description: "Cream tea with fruit scones" }
      ]
    },
    "bangkok": {
      city: "Bangkok",
      country: "Thailand",
      foods: [
        { name: "Pad Thai", emoji: "🍝", description: "Stir-fried rice noodles with shrimp and peanuts" },
        { name: "Tom Yum", emoji: "🍲", description: "Hot and sour soup with shrimp" },
        { name: "Green Curry", emoji: "🥘", description: "Spicy green coconut curry" },
        { name: "Mango Sticky Rice", emoji: "🥭", description: "Sweet sticky rice with fresh mango" },
        { name: "Spring Rolls", emoji: "🥟", description: "Crispy fried rolls with filling" }
      ]
    },
    "delhi": {
      city: "Delhi",
      country: "India",
      foods: [
        { name: "Butter Chicken", emoji: "🍗", description: "Chicken in creamy tomato sauce" },
        { name: "Biryani", emoji: "🍚", description: "Fragrant rice with meat or vegetables" },
        { name: "Samosa", emoji: "🥟", description: "Triangular pastry with spiced potato filling" },
        { name: "Naan", emoji: "🥖", description: "Fluffy Indian bread baked in clay oven" },
        { name: "Chaat", emoji: "🥜", description: "Savory street snack with tamarind chutney" }
      ]
    },
    "mexico city": {
      city: "Mexico City",
      country: "Mexico",
      foods: [
        { name: "Tacos", emoji: "🌮", description: "Tortillas with meat, cheese, and toppings" },
        { name: "Enchiladas", emoji: "🌯", description: "Rolled tortillas with sauce and filling" },
        { name: "Guacamole", emoji: "🥑", description: "Mashed avocado with lime and cilantro" },
        { name: "Tamales", emoji: "🌽", description: "Corn dough with meat wrapped in corn husks" },
        { name: "Mole", emoji: "🍲", description: "Complex sauce with chocolate and spices" }
      ]
    },
    "istanbul": {
      city: "Istanbul",
      country: "Turkey",
      foods: [
        { name: "Kebab", emoji: "🍖", description: "Grilled meat on skewers" },
        { name: "Baklava", emoji: "🥐", description: "Phyllo pastry with nuts and honey" },
        { name: "Meze", emoji: "🍟", description: "Selection of appetizers and dips" },
        { name: "Pide", emoji: "🥖", description: "Boat-shaped bread with various toppings" },
        { name: "Turkish Delight", emoji: "🍬", description: "Sweet confection with rosewater and nuts" }
      ]
    }
  };

  const fetchFood = (cityName) => {
    if (!cityName) return;
    setLoading(true);
    setError("");

    // Simulate API call with timeout
    setTimeout(() => {
      const cityKey = cityName.toLowerCase();
      const foundFood = foodDatabase[cityKey];

      if (foundFood) {
        setFoodData(foundFood);
        setCity(foundFood.city);
        setError("");
      } else {
        setError(`Sorry, we don't have food data for "${cityName}" yet. Try searching for: New York, Paris, Tokyo, London, Bangkok, Delhi, Mexico City, or Istanbul.`);
        setFoodData(null);
      }
      setLoading(false);
    }, 500);
  };

  const handleSearch = () => {
    if (inputCity.trim()) {
      fetchFood(inputCity);
      setInputCity("");
    }
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-brand">Food</div>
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
        background: 'linear-gradient(135deg, #f39c12 0%, #e74c3c 100%)',
        padding: '4rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2.8em' }}>Famous Foods</h1>
        <p style={{ margin: '0', fontSize: '1.1em', opacity: 0.95, color: '#f0f0f0' }}>Discover the most famous and delicious foods from cities around the world</p>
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

      {/* Food Display */}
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

          {!loading && !error && foodData && (
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>
              <div className="feature-card" style={{ 
                textAlign: 'center',
                marginBottom: '2rem'
              }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🍴</div>
                <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '2.4em' }}>
                  Famous Foods of {foodData.city}
                </h2>
                <p style={{ margin: '0.5rem 0 0 0', fontSize: '1.1em', color: 'var(--text-light)' }}>
                  {foodData.country}
                </p>
              </div>

              <div style={{ 
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: '1.5rem'
              }}>
                {foodData.foods.map((food, index) => (
                  <div key={index} className="feature-card" style={{
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem'
                  }}>
                    <div style={{ fontSize: '3rem', minWidth: '60px' }}>
                      {food.emoji}
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.4em', color: 'var(--text-dark)' }}>
                        {food.name}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.95em', color: 'var(--text-light)', lineHeight: '1.6' }}>
                        {food.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && !error && !foodData && (
            <div className="feature-card" style={{ 
              maxWidth: '500px',
              margin: '0 auto',
              textAlign: 'center'
            }}>
              <p style={{ margin: 0, fontSize: '1.1em', color: 'var(--text-light)' }}>
                Search for a city to discover its famous foods!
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

export default Food;
