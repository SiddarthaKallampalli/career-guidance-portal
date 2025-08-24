import React from 'react';
import './CSS/education.css';

const Education = () => {
  return (
    <div className="education-container">
      <header>
        <h1>Education Paths</h1>
        <p>Find your best route through academics</p>
      </header>

      <section className="education-content">
        <div className="education-card">
          <h2>Engineering</h2>
          <p>B.E/B.Tech, Diploma, Integrated programs...</p>
        </div>

        <div className="education-card">
          <h2>Medical</h2>
          <p>MBBS, BDS, BAMS, BHMS, Nursing...</p>
        </div>

        <div className="education-card">
          <h2>Arts & Humanities</h2>
          <p>BA, BFA, Literature, Sociology, Psychology...</p>
        </div>

        <div className="education-card">
          <h2>Commerce</h2>
          <p>B.Com, BBA, CA, CS, Economics...</p>
        </div>

        <div className="education-card">
          <h2>Science</h2>
          <p>B.Sc (Physics, Chemistry, Math, etc), BCA...</p>
        </div>
      </section>
    </div>
  );
};

export default Education;
