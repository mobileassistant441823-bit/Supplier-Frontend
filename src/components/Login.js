import React, { useState } from 'react';
import axios from 'axios';
import API_ENDPOINTS from '../config/ApiConfig'; // Contains your /auth/login endpoint
import '../Login.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post(API_ENDPOINTS.login, formData);
      const { token } = response.data;
      console.log("✅ Token received:", token); 
      // Save token in localStorage
      localStorage.setItem('token', token);

      // Redirect or show success
      window.location.href = '/Application'; // Or use React Router
    } catch (err) {
      if (err.response && err.response.data) {
        setError(err.response.data.message || 'Login failed');
      } else {
        setError('Network error: ' + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid vh-100 d-flex align-items-center justify-content-center"
         style={{ background: 'linear-gradient(135deg, #10319c 40%, #ff4d97 100%)' }}>
      <div className="card shadow-lg w-100" style={{ maxWidth: '900px' }}>
        <div className="row g-0">

          <div className="col-md-8 d-none d-md-block">
            <img src="/Assets/supply.png" alt="supplier"
                 className="img-fluid h-100 w-100" style={{ objectFit: 'cover' }} />
          </div>

          <div className="col-md-4 p-5"
               style={{ background: 'linear-gradient(135deg, #10319c 40%, #ff4d97 100%)' }}>
            <h2 className="mb-4 text-center text-white">Login</h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-light w-100 mb-3" disabled={loading}>
                {loading ? 'Logging in...' : 'Login'}
              </button>

              <div className="text-center mb-2">
                <a href="/forgot-password" className="text-white text-decoration-underline">
                  Forgot Password?
                </a>
              </div>

              <p className="text-center text-white">
                Not registered? <a href="/Register" className="text-white text-decoration-underline">Sign Up</a>
              </p>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
