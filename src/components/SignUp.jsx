import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const [step, setStep] = useState(1); // 1 = details, 2 = verify code
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enteredCode, setEnteredCode] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { registerUser, verifyUser } = useAuth();

  const handleSendCode = (e) => {
    e.preventDefault();
    setError('');

    const result = registerUser(email, phone);
    if (!result.success) {
      setError(result.message);
      return;
    }

    // MOCK verification code, generated in the browser since there's no
    // backend yet to actually send an email/SMS. Replace this block with
    // a call to your backend once it exists.
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setStep(2);
  };

  const handleVerify = (e) => {
    e.preventDefault();
    setError('');

    if (enteredCode.trim() !== generatedCode) {
      setError('That code doesn\u2019t match. Please check and try again.');
      return;
    }

    verifyUser(email);
    navigate('/login');
  };

  return (
    <section className="auth-section">
      <div className="auth-card">
        <h2>Create Your Account</h2>
        <div className="gold-accent"></div>

        {step === 1 && (
          <form className="auth-form" onSubmit={handleSendCode}>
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
            <div className="input-group">
              <input
                type="tel"
                required
                placeholder=" "
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <label>Phone Number</label>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button className="submit-btn" type="submit">
              Send Verification Code
            </button>
          </form>
        )}

        {step === 2 && (
          <form className="auth-form" onSubmit={handleVerify}>
            <p className="auth-info">
              No backend is connected yet, so this is a demo code rather than
              a real email or SMS. For now, enter this code:{' '}
              <strong>{generatedCode}</strong>
            </p>

            <div className="input-group">
              <input
                type="text"
                required
                placeholder=" "
                maxLength={6}
                value={enteredCode}
                onChange={(e) => setEnteredCode(e.target.value)}
              />
              <label>Enter 6-digit Code</label>
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button className="submit-btn" type="submit">
              Verify &amp; Continue
            </button>
          </form>
        )}

        <p className="auth-switch">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </section>
  );
}
