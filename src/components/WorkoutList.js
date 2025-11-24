import React, { useEffect, useState } from 'react';
import axios from 'axios';

const WorkoutList = ({ refreshTrigger }) => {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWorkouts = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setWorkouts([]); // Clear workouts if no token
        setLoading(false);
        return;
      }

      try {
        const config = {
          headers: {
            'x-auth-token': token,
          },
        };
        const res = await axios.get('http://localhost:5000/api/workouts', config);
        setWorkouts(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Fetch Workouts Error:', err.response ? err.response.data : err.message);
        setError('Failed to fetch workouts: ' + (err.response ? err.response.data.msg : err.message));
        setLoading(false);
        // Optionally clear token if it's invalid
        if (err.response && err.response.status === 401) {
          localStorage.removeItem('token');
          alert('Session expired or invalid token. Please log in again.');
          // In a real app, you would redirect to login page
        }
      }
    };

    fetchWorkouts();
  }, [refreshTrigger]); // Re-run effect when refreshTrigger changes

  const onDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this workout?')) {
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please log in to delete a workout.');
      return;
    }

    try {
      const config = {
        headers: {
          'x-auth-token': token,
        },
      };
      // Use a template literal so the actual id is inserted
      await axios.delete(`http://localhost:5000/api/workouts/${id}`, config);
      alert('Workout deleted successfully!');
      // Update the list by filtering out the deleted workout
      setWorkouts(workouts.filter(workout => workout._id !== id));
    } catch (err) {
      console.error('Delete Workout Error:', err.response ? err.response.data : err.message);
      alert('Failed to delete workout: ' + (err.response ? err.response.data.msg : err.message));
    }
  };


  if (loading) return <p>Loading workouts...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (workouts.length === 0) return <p>No workouts recorded yet. Add one!</p>;

  return (
    <div>
      <h3>Your Workouts</h3>
      <ul>
        {workouts.map((workout) => (
          <li key={workout._id}>
            <strong>{workout.type}</strong> on {new Date(workout.date).toLocaleDateString()}
            <br />
            Duration: {workout.duration} mins
            {workout.distance > 0 && ` | Distance: ${workout.distance} km`}
            {workout.caloriesBurned > 0 && ` | Calories: ${workout.caloriesBurned}`}
            {workout.notes && ` | Notes: ${workout.notes}`}
            <button onClick={() => onDelete(workout._id)} style={{ marginLeft: '10px', background: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default WorkoutList;