import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { loginUser } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const result = loginUser(email);
    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate('/');
  };

  return (
    <section className="auth-section">
      <div className="auth-card">
        <h2>Welcome Back</h2>
        <div className="gold-accent"></div>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="input-group">
            <input
              type="email"
              required
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Email Address</label>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <button className="submit-btn" type="submit">
            Log In
          </button>
        </form>

        <p className="auth-switch">
          Don&rsquo;t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </section>
  );
}
