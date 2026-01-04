import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ParticleBackground from './ParticleBackground';
import { getAllCourses } from '../services/CourseService';
import type { Course } from '../services/CourseService';
import './Home.css';

const Home: React.FC = () => {
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);

  useEffect(() => {
    // Fetch courses for "Featured Texts"
    getAllCourses().then(data => {
      setFeaturedCourses(data.slice(0, 3));
    }).catch(err => console.error("Failed to load featured texts", err));
  }, []);

  return (
    <div className="home-container">
      <ParticleBackground />
      
      {/* 1. Hero / The Threshold */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="gothic-title-large">The Cathedral of Knowledge</h1>
          <p className="hero-subtitle">Where minds ascend through discipline, reason, and truth</p>
          <div className="cta-group">
            <Link to="/courses" className="btn-primary hero-btn">Enter the Sanctuary</Link>
            <Link to="/courses" className="btn-secondary hero-btn">Browse the Scriptorium</Link>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>▼</span>
        </div>
      </section>

      {/* 2. The Oath (Philosophy) */}
      <section className="oath-section">
        <div className="parchment-container">
          <h2 className="section-title">The Oath</h2>
          <p className="oath-text">
            "We do not seek knowledge for power, but for illumination.<br/>
            We pledge to discipline the mind, to question the shadow,<br/>
            and to build the Cathedral of Truth, stone by stone."
          </p>
          <div className="seal-mark"></div>
        </div>
      </section>

      {/* 3. Navigation by Place */}
      <section className="navigation-places">
        <h2 className="section-title">Realms of the Cathedral</h2>
        <div className="places-grid">
          <Link to="/" className="place-card">
            <div className="place-icon">🏛️</div>
            <h3>Sanctuary</h3>
            <p>The Threshold</p>
          </Link>
          <Link to="/courses" className="place-card">
            <div className="place-icon">📜</div>
            <h3>Scriptorium</h3>
            <p>The Archive of Texts</p>
          </Link>
          <Link to="/register" className="place-card">
            <div className="place-icon">🕯️</div>
            <h3>Hall of Initiates</h3>
            <p>Begin the Journey</p>
          </Link>
          <Link to="/profile" className="place-card">
            <div className="place-icon">🔮</div>
            <h3>Chamber of Scholars</h3>
            <p>Your Grimoire</p>
          </Link>
        </div>
      </section>

      {/* 4. Featured Texts */}
      <section className="featured-texts">
        <h2 className="section-title">Illuminated Texts</h2>
        <div className="featured-grid">
          {featuredCourses.map(course => (
            <div key={course.id} className="featured-card illuminated">
              <div className="card-glow"></div>
              <h4>{course.titre}</h4>
              <span className="mastery-level">{course.niveau}</span>
              <p className="professor-name">Magister {course.professeur?.nom || 'Unknown'}</p>
            </div>
          ))}
          {featuredCourses.length === 0 && <p>The archives are currently sealed.</p>}
        </div>
      </section>

      {/* 5. The Scholars (Static for now) */}
      <section className="scholars-section">
        <h2 className="section-title">The High Scholars</h2>
        <div className="scholars-grid">
          <div className="scholar-card">
            <div className="scholar-sigil">⚔️</div>
            <h3>Prof. Valerius</h3>
            <p className="specialty">Logic & Reason</p>
            <p className="motto">"Truth cuts deeper than steel."</p>
            <button className="btn-text">Enter Chambers</button>
          </div>
          <div className="scholar-card">
            <div className="scholar-sigil">👁️</div>
            <h3>Magister Elara</h3>
            <p className="specialty">Arcane History</p>
            <p className="motto">"The past is a lantern for the future."</p>
            <button className="btn-text">Enter Chambers</button>
          </div>
          <div className="scholar-card">
            <div className="scholar-sigil">⚖️</div>
            <h3>Archivist Thorne</h3>
            <p className="specialty">Ethics of Power</p>
            <p className="motto">"Balance in all things."</p>
            <button className="btn-text">Enter Chambers</button>
          </div>
        </div>
      </section>

      {/* 6. How the Cathedral Works */}
      <section className="how-it-works">
        <div className="step">
          <div className="step-icon">I</div>
          <h3>Enter as an Initiate</h3>
        </div>
        <div className="step-line"></div>
        <div className="step">
          <div className="step-icon">II</div>
          <h3>Study in the Scriptorium</h3>
        </div>
        <div className="step-line"></div>
        <div className="step">
          <div className="step-icon">III</div>
          <h3>Illuminate the Mind</h3>
        </div>
      </section>

      {/* 7. The Whisper (AI) */}
      <section className="whisper-section">
        <div className="whisper-container">
          <p className="whisper-text">"The Cathedral listens. Seek guidance, and the walls shall speak."</p>
          <button className="btn-secondary">Consult the Whisper</button>
        </div>
      </section>

      {/* 8. Echoes of Minds */}
      <section className="echoes-section">
        <h2 className="section-title">Echoes of Minds</h2>
        <div className="testimonials-grid">
          <div className="testimonial">
            <p>"I came seeking facts. I found a way of being."</p>
            <span className="author">- Initiate Kael</span>
          </div>
          <div className="testimonial">
            <p>"The texts here breathe. They are not dead words."</p>
            <span className="author">- Scholar Vance</span>
          </div>
        </div>
      </section>

      {/* 9. The Index (Stats) */}
      <section className="index-section">
        <div className="stat">
          <span className="stat-number">1,024</span>
          <span className="stat-label">Texts Preserved</span>
        </div>
        <div className="stat">
          <span className="stat-number">42</span>
          <span className="stat-label">Scholars in Residence</span>
        </div>
        <div className="stat">
          <span className="stat-number">8,900</span>
          <span className="stat-label">Illuminated Minds</span>
        </div>
      </section>

      {/* 10. Closing Section */}
      <section className="closing-section">
        <p className="closing-line">The ascent begins with a single step into the dark.</p>
        <Link to="/register" className="btn-primary large-btn">Begin the Ascent</Link>
      </section>

    </div>
  );
};

export default Home;

