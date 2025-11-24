import React, { useState, useEffect } from 'react';
import './App.css';
import Register from './components/Register';
import Login from './components/Login';
import WorkoutForm from './components/WorkoutForm';
import WorkoutList from './components/WorkoutList';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [refreshWorkouts, setRefreshWorkouts] = useState(0); // State to trigger workout list refresh

  useEffect(() => {
    // Check for token on initial load
    if (localStorage.getItem('token')) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
  }, []); // Run once on component mount

  // Function to call after successful login/registration
  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setRefreshWorkouts(prev => prev + 1); // Trigger workout list refresh
  };

  // Function to call after a workout is added
  const handleWorkoutAdded = () => {
    setRefreshWorkouts(prev => prev + 1); // Trigger workout list refresh
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setRefreshWorkouts(prev => prev + 1); // Trigger refresh to clear list
    alert('Logged out successfully!');
  };

  return (
    <div className="App">
      <h1>Fitness Tracker Frontend</h1>

      {isAuthenticated ? (
        <div>
          <p>You are logged in.</p>
          <button onClick={handleLogout} style={{ background: '#ff9800', color: 'white', border: 'none', padding: '10px 15px', borderRadius: '4px', cursor: 'pointer', marginBottom: '20px' }}>Logout</button>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '50px', marginTop: '30px' }}>
            <div style={{ border: '1px solid #eee', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <WorkoutForm onWorkoutAdded={handleWorkoutAdded} />
            </div>
            <div style={{ border: '1px solid #eee', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <WorkoutList refreshTrigger={refreshWorkouts} />
            </div>
          </div>
        </div>
      ) : (
        <section>
          <div style={{ border: '1px solid #eee', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <Register onAuthSuccess={handleAuthSuccess} />
          </div>
          <div style={{ border: '1px solid #eee', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <Login onAuthSuccess={handleAuthSuccess} />
          </div>
        </section>
      )}
    </div>
  );
}

export default App;