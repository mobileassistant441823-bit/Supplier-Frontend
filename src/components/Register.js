import React, { useEffect, useState } from 'react';
import axios from 'axios';
import API_ENDPOINTS from '../config/ApiConfig';
const Register = () => {
  const [animateTruck, setAnimateTruck] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    setAnimateTruck(true);
  }, []);

  

const handleRegister = async (event) => {
  event.preventDefault();
  setError('');
  setSuccessMsg('');
  setLoading(true);

  const form = event.target;
  const data = {
    mobile: form.mobile.value.trim(),
    companyName: form.companyName.value.trim(),
    email: form.email.value.trim(),
    password: form.password.value,
    confirmPassword: form.confirmPassword.value,
  };

  try {
    const response = await axios.post(API_ENDPOINTS.Register, data);
    setSuccessMsg(response.data.message || 'User registered successfully');
    form.reset();
  } catch (err) {
    if (err.response) {
      setError(err.response.data.message || 'Registration failed');
    } else {
      setError('Network error: ' + err.message);
    }
  } finally {
    setLoading(false);
  }
};


  return (
    <div
      className="container-fluid d-flex align-items-center justify-content-center"
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #10319c 40%, #ff4d97 100%)',
      }}
    >
      {/* Inline CSS */}
      <style>{`
        .register-wrapper {
          display: flex;
          max-width: 100%;
          width: 100%;
          position: relative;
          color: white;
          font-family: Arial, sans-serif;
          overflow: hidden;
        }
        .left-side {
          flex: 1;
          padding: 40px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          font-size: 1.2rem;
          line-height: 1.5;
          user-select: none;
          position: relative;
          overflow: hidden;
        }
        .right-side {
          flex: 1;
          position: relative;
          padding: 40px 30px 30px 30px;
        }

        .truck {
          position: relative;
          top: 110px;
          left: 0;
          height: 80px;
          opacity: 1;
          z-index: 10;
        }

        .truck.drive {
          animation: driveToCenter 1.5s ease-out forwards;
          position: absolute;
        }

        @keyframes driveToCenter {
          0% {
            left: 0;
          }
          100% {
            left: 50%;
            transform: translateX(-50%);
          }
        }
        @media (max-width: 767.98px) {
          .left-side {
            display: none !important;
          }
        }
      `}</style>

      <div className="register-wrapper">
        {/* Left Side */}
        <div className="left-side">
          <div className={`truck ${animateTruck ? 'drive' : ''}`}>
            <img
              src="/Assets/truck.png"
              alt="Courier Truck"
              style={{ height: '80px', width: '100px', objectFit: 'contain' }}
            />
          </div>
          <h1>Welcome to Supplier Portal</h1>
          <p>
            Manage your supplies efficiently and effortlessly.
            <br />
            Register now to access your dashboard,
            <br />
            track payments, and connect with Us
            <br />
            — Bringing all together.
          </p>
        </div>

        {/* Right Side */}
        <div className="right-side">
          <div className="card shadow-lg p-4" style={{ zIndex: 1 }}>
            <div style={{ textAlign: 'left' }}>
              <img
                src="/Assets/Dlogo.png"
                style={{
                  height: '40px',
                  display: 'inline-block',
                  width: 'auto',
                  objectFit: 'contain',
                }}
              />
            </div>
            <h2 className="text-center mb-4 text-dark">Let's get started</h2>

            {/* Show error or success messages */}
            {error && <div className="alert alert-danger">{error}</div>}
            {successMsg && <div className="alert alert-success">{successMsg}</div>}

            <form onSubmit={handleRegister}>
              <div className="mb-3">
                <input
                  name="mobile"
                  type="text"
                  className="form-control"
                  placeholder="Mobile"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  name="companyName"
                  type="text"
                  className="form-control"
                  placeholder="Company Name"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  name="email"
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  name="password"
                  type="password"
                  className="form-control"
                  placeholder="Password"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  name="confirmPassword"
                  type="password"
                  className="form-control"
                  placeholder="Confirm Password"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
              <p className="text-center mt-3">
                Already have an account? <a href="/">Login here</a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
