import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-container">
      <div class="hero-section">
        <h2 class="gothic-subtitle">Enter the Sanctuary of Wisdom</h2>
        <p class="hero-text">
          Welcome to the Cathedral of Knowledge. Here, learning is a sacred journey.
          Explore our vast scriptorium of courses and elevate your mind.
        </p>
        <div class="cta-group">
          <a routerLink="/courses" class="btn-primary">Enter Scriptorium</a>
          <a routerLink="/register" class="btn-secondary">Take the Oath</a>
        </div>
      </div>
      
      <div class="features-grid">
        <div class="feature-card">
          <h3>Sacred Texts</h3>
          <p>Access a curated collection of knowledge from the ancients to the moderns.</p>
        </div>
        <div class="feature-card">
          <h3>Master Architects</h3>
          <p>Learn from the builders of the digital age.</p>
        </div>
        <div class="feature-card">
          <h3>Community of Scholars</h3>
          <p>Join a fellowship of like-minded seekers of truth.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      display: flex;
      flex-direction: column;
      gap: 4rem;
      text-align: center;
    }

    .hero-section {
      padding: 4rem 2rem;
      background: linear-gradient(180deg, rgba(11,11,13,0) 0%, rgba(28,28,36,0.5) 100%);
      border-bottom: 1px solid var(--color-accent);
    }

    .hero-text {
      font-size: 1.2rem;
      max-width: 800px;
      margin: 1.5rem auto;
      color: var(--color-text-secondary);
    }

    .cta-group {
      display: flex;
      justify-content: center;
      gap: 2rem;
      margin-top: 2.5rem;
    }

    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      padding: 0 2rem;
    }

    .feature-card {
      background-color: var(--color-card);
      padding: 2rem;
      border: 1px solid var(--color-accent);
      border-radius: 4px;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .feature-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0,0,0,0.5);
      border-color: var(--color-gold);
    }

    .feature-card h3 {
      color: var(--color-gold);
      margin-bottom: 1rem;
      font-family: 'Cinzel', serif;
    }
  `]
})
export class HomeComponent {}
