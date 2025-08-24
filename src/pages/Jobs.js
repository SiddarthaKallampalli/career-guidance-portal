import React from 'react';
import './CSS/jobs.css';

const Jobs = () => {
  return (
    <div className="jobs-container">
      <header>
        <h1>Career Opportunities</h1>
        <p>Explore jobs based on your skills and interests</p>
      </header>

      <section className="jobs-grid">
        <div className="job-card">
          <h2>Software Developer</h2>
          <p>Develop web, mobile, or desktop apps using modern technologies.</p>
        </div>

        <div className="job-card">
          <h2>Doctor</h2>
          <p>Diagnose and treat patients in hospitals or private practice.</p>
        </div>

        <div className="job-card">
          <h2>Lawyer</h2>
          <p>Represent clients, draft legal documents, and work in the judiciary.</p>
        </div>

        <div className="job-card">
          <h2>Graphic Designer</h2>
          <p>Create visual content for branding, advertising, and media.</p>
        </div>

        <div className="job-card">
          <h2>Entrepreneur</h2>
          <p>Start and manage your own business with innovation and leadership.</p>
        </div>
      </section>
    </div>
  );
};

export default Jobs;
