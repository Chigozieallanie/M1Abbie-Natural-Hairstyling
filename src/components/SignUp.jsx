import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SignUp() {
  const [step, setStep] = useState(1); // 1 = details, 2 = verify code
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enteredCode, setEnteredCode] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { registerUser, verifyUser } = useAuth();

  const handleSendCode = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = await registerUser(email, phone);
    setIsSubmitting(false);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setStep(2);
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    const result = await verifyUser(email, enteredCode.trim());
    setIsSubmitting(false);

    if (!result.success) {
      setError(result.message);
      return;
    }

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

            <button className="submit-btn" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Verification Code'}
            </button>
          </form>
        )}

        {step === 2 && (
          <form className="auth-form" onSubmit={handleVerify}>
            <p className="auth-info">
              We sent a 6-digit verification code to <strong>{email}</strong>.
              Enter it below to confirm your account.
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

            <button className="submit-btn" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Verifying...' : 'Verify & Continue'}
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
