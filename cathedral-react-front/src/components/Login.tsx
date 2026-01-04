import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/AuthService';
import './AddCourse.css'; // Reuse form styles

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await login({ username, password });
      navigate('/');
    } catch (err: any) {
      console.error('Login failed', err);
      const errorMessage = err.response?.data?.message || 'Invalid credentials. The gates remain closed.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-course-container">
      <div className="form-card">
        <h2 className="gothic-subtitle">Initiation</h2>
        <p className="subtitle">Enter the sanctuary.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              className="form-control" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              className="form-control" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="actions">
            <button type="submit" className="btn-primary full-width" disabled={isLoading}>
              {isLoading ? 'Entering...' : 'Enter'}
            </button>
          </div>
          
          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <Link to="/register" style={{ color: 'var(--color-highlight)' }}>Not yet initiated? Take the Oath.</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
