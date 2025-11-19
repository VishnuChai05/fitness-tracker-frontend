import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ onAuthSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const { email, password } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

 const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const body = JSON.stringify({ email, password });

      // THIS LINE IS WHERE `res` IS DEFINED.
      // Make sure it's present and correct.
      const res = await axios.post('http://localhost:5000/api/auth/login', body, config); // <--- 'res' is defined here

      console.log('Login Successful:', res.data); // Now `res.data` is valid
      localStorage.setItem('token', res.data.token);
      alert('Login Successful! Token stored.');
      if (onAuthSuccess) {
        onAuthSuccess();
      }
    } catch (err) {
      console.error('Login Error:', err.response ? err.response.data : err.message);
      alert('Login Failed: ' + (err.response ? err.response.data.msg : err.message));
    }
  };
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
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
        <input type="submit" value="Login" />
      </form>
    </div>
  );
};

export default Login;