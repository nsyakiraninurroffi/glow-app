import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [routines, setRoutines] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Mengambil data dari API Laravel kita sendiri!
    const fetchRoutines = async () => {
      try {
        const response = await fetch('http://127.0.0.1:8000/api/routines');
        const data = await response.json();
        setRoutines(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setTimeout(() => setIsLoading(false), 800); // Simulasi loading smooth
      }
    };
    fetchRoutines();
  }, []);

  const morningRoutines = routines.filter(r => r.time_of_day === 'morning');
  const nightRoutines = routines.filter(r => r.time_of_day === 'night');

  return (
    <div className="glow-container">
      <header className="glow-header fade-in">
        <h1>Glow.</h1>
        <p>Your daily aesthetic skincare ritual.</p>
      </header>

      {isLoading ? (
        <div className="loader fade-in">✨ Preparing your vanity...</div>
      ) : (
        <main className="routine-wrapper">
          <section className="routine-section fade-in-up delay-1">
            <div className="section-header">
              <h2>🌤️ Morning Ritual</h2>
              <span className="badge">Protect & Hydrate</span>
            </div>
            <div className="card-grid">
              {morningRoutines.map((item) => (
                <div key={item.id} className="routine-card">
                  <span className="step-label">{item.step}</span>
                  <h3>{item.name}</h3>
                </div>
              ))}
            </div>
          </section>

          <section className="routine-section fade-in-up delay-2">
            <div className="section-header">
              <h2>🌙 Night Ritual</h2>
              <span className="badge night">Repair & Rest</span>
            </div>
            <div className="card-grid">
              {nightRoutines.map((item) => (
                <div key={item.id} className="routine-card night-card">
                  <span className="step-label">{item.step}</span>
                  <h3>{item.name}</h3>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;