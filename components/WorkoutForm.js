import React, { useState } from 'react';
import axios from 'axios';

const WorkoutForm = ({ onWorkoutAdded }) => {
  const [formData, setFormData] = useState({
    type: 'Running', // Default value
    duration: '',
    distance: '',
    caloriesBurned: '',
    notes: '',
    date: new Date().toISOString().split('T')[0], // Default to today's date
  });

  const { type, duration, distance, caloriesBurned, notes, date } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token'); // Get token from local storage

    if (!token) {
      alert('Please log in to add a workout.');
      return;
    }

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token, // Send the token in the header
        },
      };

      const body = JSON.stringify({ type, duration, distance, caloriesBurned, notes, date });

      // Replace with your backend API URL
      const res = await axios.post('http://localhost:5000/api/workouts', body, config);

      console.log('Workout Added:', res.data);
      alert('Workout added successfully!');
      setFormData({ // Clear form after submission, and reset date
        type: 'Running',
        duration: '',
        distance: '',
        caloriesBurned: '',
        notes: '',
        date: new Date().toISOString().split('T')[0],
      });
      if (onWorkoutAdded) {
        onWorkoutAdded(res.data); // Notify parent component to refresh list
      }
    } catch (err) {
      console.error('Workout Add Error:', err.response ? err.response.data : err.message);
      alert('Failed to add workout: ' + (err.response ? err.response.data.msg : err.message));
    }
  };

  return (
    <div>
      <h3>Add New Workout</h3>
      <form onSubmit={onSubmit}>
        <div>
          <label>Type:</label>
          <select name="type" value={type} onChange={onChange} required>
            <option value="Running">Running</option>
            <option value="Weightlifting">Weightlifting</option>
            <option value="Cycling">Cycling</option>
            <option value="Swimming">Swimming</option>
            <option value="Yoga">Yoga</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label>Duration (minutes):</label>
          <input
            type="number"
            placeholder="Duration"
            name="duration"
            value={duration}
            onChange={onChange}
            required
            min="1"
          />
        </div>
        <div>
          <label>Distance (km, optional):</label>
          <input
            type="number"
            placeholder="Distance"
            name="distance"
            value={distance}
            onChange={onChange}
            min="0"
            step="0.1"
          />
        </div>
        <div>
          <label>Calories Burned (optional):</label>
          <input
            type="number"
            placeholder="Calories Burned"
            name="caloriesBurned"
            value={caloriesBurned}
            onChange={onChange}
            min="0"
          />
        </div>
        <div>
          <label>Notes (optional):</label>
          <textarea
            placeholder="Notes about your workout"
            name="notes"
            value={notes}
            onChange={onChange}
            maxLength="500"
          ></textarea>
        </div>
        <div>
          <label>Date:</label>
          <input
            type="date"
            name="date"
            value={date}
            onChange={onChange}
            required
          />
        </div>
        <input type="submit" value="Add Workout" />
      </form>
    </div>
  );
};

export default WorkoutForm;