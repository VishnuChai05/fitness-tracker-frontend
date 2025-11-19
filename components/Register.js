import React, { useState } from 'react';
import axios from 'axios';

const Register = ({ onAuthSuccess }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  const { username, email, password } = formData;

  // Handler to keep form state updated (same pattern as Login.js)
  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

const onSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const body = JSON.stringify({ username, email, password });

      // THIS LINE IS WHERE `res` IS DEFINED.
      // Make sure it's present and correct.
      const res = await axios.post('http://localhost:5000/api/auth/register', body, config); // <--- 'res' is defined here

      // If registration is successful, you'll get a token
      console.log('Registration Successful:', res.data); // Now `res.data` is valid
      localStorage.setItem('token', res.data.token);
      alert('Registration Successful! Token stored.');
      if (onAuthSuccess) {
        onAuthSuccess();
      }

    } catch (err) {
      console.error('Registration Error:', err.response ? err.response.data : err.message);
      alert('Registration Failed: ' + (err.response ? err.response.data.msg : err.message));
    }
  };
  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={onSubmit}>
        <div>
          <input
            type="text"
            placeholder="Username"
            name="username"
            value={username}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email Address"
            name="email"
            value={email}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={password}
            onChange={onChange}
            minLength="6"
            required
          />
        </div>
        <input type="submit" value="Register" />
      </form>
    </div>
  );
};

export default Register;