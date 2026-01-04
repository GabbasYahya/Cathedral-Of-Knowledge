import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/AuthService';
import type { RegisterRequest } from '../services/AuthService';
import './AddCourse.css'; // Reuse form styles

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterRequest>({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: 'STUDENT'
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      await register(formData);
      navigate('/login');
    } catch (err: any) {
      console.error('Registration failed', err);
      const errorMessage = err.response?.data?.message || 'Failed to take the oath. The registry may be full or the name taken.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="create-course-container">
      <div className="form-card">
        <h2 className="gothic-subtitle">The Oath</h2>
        <p className="subtitle">Join the fellowship of scholars.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input 
              type="text" 
              id="username" 
              className="form-control" 
              value={formData.username}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-row">
            <div className="form-group half">
              <label htmlFor="firstName">First Name</label>
              <input 
                type="text" 
                id="firstName" 
                className="form-control" 
                value={formData.firstName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group half">
              <label htmlFor="lastName">Last Name</label>
              <input 
                type="text" 
                id="lastName" 
                className="form-control" 
                value={formData.lastName}
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              className="form-control" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              className="form-control" 
              value={formData.password}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select 
              id="role" 
              className="form-control" 
              value={formData.role}
              onChange={handleChange}
            >
              <option value="STUDENT">Student</option>
              <option value="PROFESSOR">Professor</option>
            </select>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="actions">
            <button type="submit" className="btn-primary full-width" disabled={isLoading}>
              {isLoading ? 'Taking Oath...' : 'Take Oath'}
            </button>
          </div>

          <div style={{ marginTop: '1rem', textAlign: 'center' }}>
            <Link to="/login" style={{ color: 'var(--color-highlight)' }}>Already initiated? Enter here.</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
