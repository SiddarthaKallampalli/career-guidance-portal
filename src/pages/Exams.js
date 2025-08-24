import React from 'react';
import './CSS/exams.css';

const Exams = () => {
  return (
    <div className="exams-container">
      <header>
        <h1>Entrance Exams</h1>
        <p>Stay informed about important exams for your future</p>
      </header>

      <section className="exam-list">
        <div className="exam-card">
          <h2>JEE (Main & Advanced)</h2>
          <p>Engineering entrance exam for top institutes like IITs and NITs.</p>
        </div>

        <div className="exam-card">
          <h2>NEET</h2>
          <p>Medical entrance exam for MBBS, BDS, and other courses in India.</p>
        </div>

        <div className="exam-card">
          <h2>CLAT</h2>
          <p>Common Law Admission Test for admissions to law universities.</p>
        </div>

        <div className="exam-card">
          <h2>NDA</h2>
          <p>Exam for entry into the Indian Defence Forces.</p>
        </div>

        <div className="exam-card">
          <h2>UPSC</h2>
          <p>Civil Services Examination for IAS, IPS, IFS, and other roles.</p>
        </div>
      </section>
    </div>
  );
};

export default Exams;
