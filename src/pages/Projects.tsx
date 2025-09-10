import React from 'react';
import './Projects.css';

const Projects: React.FC = () => {
  return (
    <>
      <header className="page-header">
        <div className="wrap">
          <h1>Projects</h1>
          <p className="lead">A brief selection of work and experiments...</p>
        </div>
      </header>

      <section>
        <div className="wrap grid cards">
          <article className="card">
            <h3>Music Player + AI</h3>
            <p>App that plays music from YouTube and generates AI images based on each song. Backend in NestJS. Includes a React form for user input/prompts.</p>
            <div className="tech">
              <span className="tag">React.js</span>
              <span className="tag">Nest.js</span>
              <span className="tag">PostgreSQL</span>
              <span className="tag">MongoDB</span>
            </div>
          </article>

          <article className="card">
            <h3>Check Manager</h3>
            <p>Next.js app to register, track, and reconcile checks (issued/received) with SQL storage, statuses, due dates, and reports.</p>
            <div className="tech">
              <span className="tag">TypeScript</span>
              <span className="tag">MySql</span>
              <span className="tag">Next.js</span>
            </div>
          </article>

          <article className="card">
            <h3>Casino Backend</h3>
            <p>TypeScript OOP backend that simulates a casino (roulette, slots, blackjack) , bankroll management, and testable services.</p>
            <div className="tech">
              <span className="tag">TypeScript</span>
              <span className="tag">OPP</span>
              <span className="tag">Node.js</span>
            </div>
          </article>

          <article className="card">
            <h3>E-commerce API</h3>
            <p>RESTful API for an e-commerce platform with authentication, product management, shopping cart, and payment integration.</p>
            <div className="tech">
              <span className="tag">NestJS</span>
              <span className="tag">PostgreSQL</span>
              <span className="tag">JWT</span>
              <span className="tag">Stripe</span>
            </div>
          </article>

          <article className="card">
            <h3>Task Management App</h3>
            <p>Full-stack task management application with real-time updates, team collaboration, and deadline tracking.</p>
            <div className="tech">
              <span className="tag">React</span>
              <span className="tag">Socket.io</span>
              <span className="tag">MongoDB</span>
              <span className="tag">Express</span>
            </div>
          </article>

          <article className="card">
            <h3>Weather Dashboard</h3>
            <p>Interactive weather dashboard with location-based forecasts, charts, and weather alerts using external APIs.</p>
            <div className="tech">
              <span className="tag">Vue.js</span>
              <span className="tag">Chart.js</span>
              <span className="tag">API REST</span>
              <span className="tag">CSS Grid</span>
            </div>
          </article>
        </div>
      </section>
    </>
  );
};

export default Projects;