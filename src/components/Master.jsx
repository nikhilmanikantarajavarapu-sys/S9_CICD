import { Link } from "react-router-dom"
import "../components/styles.css"

function Master() {
    return (
        <>
            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="navbar-brand">🌍 Atomic</div>
                <ul className="navbar-menu">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/temperature">Weather</Link></li>
                    <li><Link to="/population">Population</Link></li>
                    <li><Link to="/food">Food</Link></li>
                    <li><Link to="/institutions">Universities</Link></li>
                </ul>
            </nav>

            {/* Hero Section */}
            <section className="hero" style={{
                background: 'linear-gradient(135deg, #0088cc 0%, #1abc9c 100%)',
                padding: '5rem 2rem',
                color: 'white',
                position: 'relative',
                overflow: 'hidden'
            }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '3rem' }}>
                    <div style={{ flex: 1, zIndex: 2 }}>
                        <h1 style={{ fontSize: '3.5em', margin: '0 0 1rem 0', fontWeight: 'bold', lineHeight: 1.2 }}>
                            Explore the World with Atomic
                        </h1>
                        <p style={{ fontSize: '1.2em', margin: '0 0 2rem 0', lineHeight: 1.6, opacity: 0.95 }}>
                            Discover real-time weather, population insights, famous cuisines, and world-class universities across the globe. Get comprehensive information about any city you're curious about.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                            <div style={{ fontSize: '0.95em', lineHeight: 1.8 }}>
                                ✨ Real-time weather data<br/>
                                📊 Population statistics<br/>
                                🍽️ Famous local cuisines
                            </div>
                            <div style={{ fontSize: '0.95em', lineHeight: 1.8 }}>
                                🎓 Leading universities<br/>
                                🌏 Global coverage<br/>
                                ⚡ Instant insights
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
                            <Link to="/temperature" style={{ padding: '0.8rem 2rem', fontSize: '1em', background: '#0056b3', color: 'white', border: 'none', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease' }} onMouseEnter={(e) => {e.target.style.background = '#004494'; e.target.style.transform = 'translateY(-2px)';}} onMouseLeave={(e) => {e.target.style.background = '#0056b3'; e.target.style.transform = 'translateY(0)';}}>🌤️ Get Weather</Link>
                            <Link to="/population" style={{ padding: '0.8rem 2rem', fontSize: '1em', background: '#0056b3', color: 'white', border: 'none', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease' }} onMouseEnter={(e) => {e.target.style.background = '#004494'; e.target.style.transform = 'translateY(-2px)';}} onMouseLeave={(e) => {e.target.style.background = '#0056b3'; e.target.style.transform = 'translateY(0)';}}>📍 City Population</Link>
                            <Link to="/food" style={{ padding: '0.8rem 2rem', fontSize: '1em', background: '#0056b3', color: 'white', border: 'none', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease' }} onMouseEnter={(e) => {e.target.style.background = '#004494'; e.target.style.transform = 'translateY(-2px)';}} onMouseLeave={(e) => {e.target.style.background = '#0056b3'; e.target.style.transform = 'translateY(0)';}}>🍽️ Famous Foods</Link>
                            <Link to="/institutions" style={{ padding: '0.8rem 2rem', fontSize: '1em', background: '#0056b3', color: 'white', border: 'none', borderRadius: '6px', textDecoration: 'none', fontWeight: '600', cursor: 'pointer', transition: 'all 0.3s ease' }} onMouseEnter={(e) => {e.target.style.background = '#004494'; e.target.style.transform = 'translateY(-2px)';}} onMouseLeave={(e) => {e.target.style.background = '#0056b3'; e.target.style.transform = 'translateY(0)';}}>🎓 Universities</Link>
                        </div>
                    </div>
                    <div style={{ flex: 1, textAlign: 'center' }}>
                        <svg width="350" height="350" viewBox="0 0 300 300" fill="none" style={{ filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.2))' }}>
                            <circle cx="150" cy="100" r="80" fill="#fff" opacity="0.15"/>
                            <circle cx="150" cy="100" r="75" fill="none" stroke="#fff" strokeWidth="2" opacity="0.3"/>
                            <path d="M 100 150 Q 150 200 200 150" stroke="#fff" strokeWidth="3" fill="none" opacity="0.8"/>
                            <circle cx="150" cy="150" r="60" fill="#fff" opacity="0.1"/>
                            <circle cx="150" cy="150" r="55" fill="none" stroke="#fff" strokeWidth="2" opacity="0.2"/>
                            <rect x="100" y="200" width="100" height="60" rx="10" fill="#fff" opacity="0.1"/>
                            <circle cx="80" cy="80" r="15" fill="#fff" opacity="0.3"/>
                            <circle cx="220" cy="120" r="12" fill="#fff" opacity="0.25"/>
                            <circle cx="130" cy="240" r="10" fill="#fff" opacity="0.2"/>
                        </svg>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '4rem 2rem', background: '#f8f9fa' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <h2 style={{ textAlign: 'center', fontSize: '2.5em', marginBottom: '0.5rem', color: '#333' }}>
                        Everything You Need to Know
                    </h2>
                    <p style={{ textAlign: 'center', fontSize: '1.1em', color: '#666', marginBottom: '3rem' }}>
                        Access comprehensive information about cities worldwide
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
                        {/* Weather Card */}
                        <Link to="/temperature" style={{ textDecoration: 'none' }}>
                            <div style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                padding: '2rem',
                                borderRadius: '12px',
                                color: 'white',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                                minHeight: '300px',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px)';
                                e.currentTarget.style.boxShadow = '0 15px 30px rgba(102, 126, 234, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{ fontSize: '3.5em', marginBottom: '1rem' }}>🌤️</div>
                                <h3 style={{ fontSize: '1.5em', margin: '0 0 1rem 0', fontWeight: 'bold' }}>
                                    Weather Data
                                </h3>
                                <p style={{ fontSize: '0.95em', lineHeight: 1.6, flex: 1 }}>
                                    Get real-time weather information for any city. Check temperature, conditions, and climate patterns instantly.
                                </p>
                            </div>
                        </Link>

                        {/* Population Card */}
                        <Link to="/population" style={{ textDecoration: 'none' }}>
                            <div style={{
                                background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                padding: '2rem',
                                borderRadius: '12px',
                                color: 'white',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                                minHeight: '300px',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px)';
                                e.currentTarget.style.boxShadow = '0 15px 30px rgba(245, 87, 108, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{ fontSize: '3.5em', marginBottom: '1rem' }}>📊</div>
                                <h3 style={{ fontSize: '1.5em', margin: '0 0 1rem 0', fontWeight: 'bold' }}>
                                    Population Stats
                                </h3>
                                <p style={{ fontSize: '0.95em', lineHeight: 1.6, flex: 1 }}>
                                    Discover demographic information and population insights for cities around the world.
                                </p>
                            </div>
                        </Link>

                        {/* Food Card */}
                        <Link to="/food" style={{ textDecoration: 'none' }}>
                            <div style={{
                                background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                                padding: '2rem',
                                borderRadius: '12px',
                                color: 'white',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                                minHeight: '300px',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px)';
                                e.currentTarget.style.boxShadow = '0 15px 30px rgba(250, 112, 154, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{ fontSize: '3.5em', marginBottom: '1rem' }}>🍽️</div>
                                <h3 style={{ fontSize: '1.5em', margin: '0 0 1rem 0', fontWeight: 'bold' }}>
                                    Famous Foods
                                </h3>
                                <p style={{ fontSize: '0.95em', lineHeight: 1.6, flex: 1 }}>
                                    Explore the culinary specialties and famous dishes from cities across the globe.
                                </p>
                            </div>
                        </Link>

                        {/* Universities Card */}
                        <Link to="/institutions" style={{ textDecoration: 'none' }}>
                            <div style={{
                                background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                padding: '2rem',
                                borderRadius: '12px',
                                color: 'white',
                                cursor: 'pointer',
                                transition: 'transform 0.3s, box-shadow 0.3s',
                                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                                minHeight: '300px',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px)';
                                e.currentTarget.style.boxShadow = '0 15px 30px rgba(79, 172, 254, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                            }}>
                                <div style={{ fontSize: '3.5em', marginBottom: '1rem' }}>🎓</div>
                                <h3 style={{ fontSize: '1.5em', margin: '0 0 1rem 0', fontWeight: 'bold' }}>
                                    Universities
                                </h3>
                                <p style={{ fontSize: '0.95em', lineHeight: 1.6, flex: 1 }}>
                                    Discover prestigious universities and educational institutions in major cities worldwide.
                                </p>
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ 
                background: 'linear-gradient(135deg, #1abc9c 0%, #0088cc 100%)',
                padding: '3rem 2rem',
                textAlign: 'center',
                color: 'white'
            }}>
                <h2 style={{ fontSize: '2em', marginBottom: '1rem' }}>Ready to Explore?</h2>
                <p style={{ fontSize: '1.1em', marginBottom: '2rem', opacity: 0.9 }}>
                    Choose a city and start discovering comprehensive information right now
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/temperature" className="btn-primary" style={{ background: 'white', color: '#0088cc' }}>
                        Start Exploring
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer style={{
                background: '#222',
                color: '#999',
                padding: '2rem',
                textAlign: 'center',
                fontSize: '0.9em'
            }}>
                <p>© 2024 Atomic - Your global city information platform. Made with ❤️</p>
            </footer>
        </>
    )
}

export default Master