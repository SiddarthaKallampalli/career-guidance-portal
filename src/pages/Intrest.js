import React from 'react';
import './CSS/interest.css';

const Interest = () => {
  return (
    <div className="interest-container">
      <header>
        <h1>Explore Your Interests</h1>
        <p>Find careers that align with what you love</p>
      </header>

      <section className="interest-grid">
        <div className="interest-card">
          <h2>Technology</h2>
          <p>Software development, AI, Cybersecurity, Robotics</p>
        </div>

        <div className="interest-card">
          <h2>Healthcare</h2>
          <p>Medicine, Nursing, Pharmacy, Public Health</p>
        </div>

        <div className="interest-card">
          <h2>Design & Creativity</h2>
          <p>Graphic Design, Animation, Fashion, UX/UI</p>
        </div>

        <div className="interest-card">
          <h2>Business</h2>
          <p>Entrepreneurship, Marketing, Finance, HR</p>
        </div>

        <div className="interest-card">
          <h2>Environment</h2>
          <p>Sustainability, Agriculture, Forestry, Wildlife</p>
        </div>
      </section>
    </div>
  );
};

export default Interest;
