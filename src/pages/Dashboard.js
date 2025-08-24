import React, { useState } from 'react';
import './Dashboard.css';
import { jsPDF } from 'jspdf';

const educationData = {
  "After 10th": [
    { name: "Diploma in Engineering", description: "A 3-year technical course focused on various fields.", eligibility: "10th pass" },
    { name: "ITI Courses", description: "Skill-based trades like Electrical, Fitter, etc.", eligibility: "10th pass" },
    { name: "Intermediate (11th & 12th)", description: "Streams like Science, Commerce, and Arts.", eligibility: "10th pass" },
    { name: "Vocational Training", description: "Programs like tailoring, beauty therapy, etc.", eligibility: "10th pass" },
    { name: "Animation, Graphics, and Multimedia", description: "Courses in graphic design, animation, 3D modeling, and more.", eligibility: "10th pass" },
    { name: "Fashion Designing", description: "Learn designing, fabric technology, pattern making, and garment construction.", eligibility: "10th pass" },
    { name: "Hotel Management", description: "Courses in hospitality, hotel operations, catering, and management.", eligibility: "10th pass" },
    { name: "Retail Management", description: "Learn retail operations, customer service, and management techniques.", eligibility: "10th pass" }
  ],
  "After 12th": [
    { name: "B.Tech / B.E.", description: "Engineering degrees in multiple disciplines.", eligibility: "12th pass with PCM" },
    { name: "MBBS", description: "Medical course for becoming a doctor.", eligibility: "12th pass with PCB" },
    { name: "B.Sc", description: "Undergraduate science degrees.", eligibility: "12th pass with Science" },
    { name: "B.Com", description: "Undergraduate commerce degree.", eligibility: "12th pass with Commerce" },
    { name: "BBA", description: "Business administration.", eligibility: "12th pass with any stream" },
    { name: "BCA", description: "Computer Applications.", eligibility: "12th pass with Science" },
    { name: "B.Des", description: "Design degree.", eligibility: "12th pass with any stream" },
    { name: "BA", description: "Arts degree.", eligibility: "12th pass with any stream" }
  ],
  "Postgraduate": [
    { name: "M.Tech", description: "Master's in engineering.", eligibility: "B.Tech or equivalent" },
    { name: "MBA", description: "Master's in Business Administration.", eligibility: "Graduation" },
    { name: "M.Sc", description: "Master's in science.", eligibility: "B.Sc or equivalent" },
    { name: "M.Com", description: "Master's in Commerce.", eligibility: "B.Com or equivalent" },
    { name: "MA", description: "Master's in Arts.", eligibility: "Graduation" },
    { name: "MCA", description: "Master's in Computer Applications.", eligibility: "BCA or equivalent" }
  ]
};

const examData = [
  { name: "JEE Main", eligibility: "12th PCM", applyLink: "https://jeemain.nta.nic.in" },
  { name: "NEET", eligibility: "12th PCB", applyLink: "https://neet.nta.nic.in" },
  { name: "CLAT", eligibility: "12th any stream", applyLink: "https://consortiumofnlus.ac.in" },
  { name: "CAT", eligibility: "Graduation", applyLink: "https://iimcat.ac.in" },
  { name: "GATE", eligibility: "B.Tech", applyLink: "https://gate.iitb.ac.in" },
  { name: "GMAT", eligibility: "Graduation", applyLink: "https://www.mba.com" },
  { name: "GRE", eligibility: "Graduation", applyLink: "https://www.ets.org/gre" },
  { name: "UPSC", eligibility: "Graduation", applyLink: "https://www.upsc.gov.in" },
  { name: "IIT JAM", eligibility: "B.Sc", applyLink: "https://jam.iitk.ac.in" },
  { name: "XAT", eligibility: "Graduation", applyLink: "https://xatonline.in" },
  { name: "AIIMS", eligibility: "12th PCB", applyLink: "https://aiimsexams.org" }
];

const jobsData = [
  { name: "Government Teacher", description: "Teaching in schools.", eligibility: "B.Ed", applyLink: "https://www.nvshq.org" },
  { name: "Indian Railway Jobs", description: "Railway posts.", eligibility: "10th+", applyLink: "https://www.rrbcdg.gov.in" },
  { name: "Bank PO", description: "Banking officer.", eligibility: "Graduation", applyLink: "https://www.ibps.in" },
  { name: "Software Engineer", description: "Software development.", eligibility: "B.Tech/BCA", applyLink: "https://www.linkedin.com/jobs" },
  { name: "Data Scientist", description: "Data analysis and ML.", eligibility: "B.Tech/M.Tech", applyLink: "https://www.naukri.com" },
  { name: "Content Writer", description: "Write digital content.", eligibility: "Graduation", applyLink: "https://www.freshersworld.com" },
  { name: "Civil Services", description: "UPSC Civil services.", eligibility: "Graduation", applyLink: "https://www.upsc.gov.in" },
  { name: "Sales Manager", description: "Handle sales teams.", eligibility: "Graduation + Exp.", applyLink: "https://www.naukri.com" }
];

const interestsData = [
  { name: "Science & Technology", description: "Explore science, R&D." },
  { name: "Arts & Humanities", description: "Languages, culture." },
  { name: "Business & Management", description: "Marketing, business." },
  { name: "Medical & Health", description: "Healthcare." },
  { name: "Law", description: "Legal studies." },
  { name: "Design & Multimedia", description: "Design and creativity." },
  { name: "Social Work", description: "Community service." },
  { name: "Sports & Fitness", description: "Fitness and coaching." }
];

function Dashboard() {
  const [selectedSection, setSelectedSection] = useState('education');
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (section) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    let content = '';

    if (selectedSection === 'education') {
      Object.entries(educationData).forEach(([level, courses]) => {
        content += `\n${level}\n`;
        courses.forEach(course => {
          content += `Course: ${course.name}\nDescription: ${course.description}\nEligibility: ${course.eligibility}\n\n`;
        });
      });
    } else if (selectedSection === 'exams') {
      examData.forEach(exam => {
        content += `\n${exam.name}\nEligibility: ${exam.eligibility}\nApply Link: ${exam.applyLink}\n\n`;
      });
    } else if (selectedSection === 'jobs') {
      jobsData.forEach(job => {
        content += `\n${job.name}\nDescription: ${job.description}\nEligibility: ${job.eligibility}\nApply Link: ${job.applyLink}\n\n`;
      });
    } else if (selectedSection === 'interests') {
      interestsData.forEach(interest => {
        content += `\n${interest.name}\nDescription: ${interest.description}\n\n`;
      });
    }

    doc.text(content, 10, 10);
    doc.save('career-guidance.pdf');
  };

  const renderEducation = () => (
    <div className="education-container">
      {Object.entries(educationData).map(([level, courses]) => (
        <div key={level}>
          <h3 onClick={() => toggleExpand(level)}>{level}</h3>
          {expanded[level] && (
            <div className="courses">
              {courses.map((course, idx) => (
                <div key={idx} className="card">
                  <h4>{course.name}</h4>
                  <p>{course.description}</p>
                  <p><strong>Eligibility:</strong> {course.eligibility}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderExams = () => (
    <div className="exams-container">
      {examData.map((exam, idx) => (
        <div key={idx} className="card">
          <h4>{exam.name}</h4>
          <p><strong>Eligibility:</strong> {exam.eligibility}</p>
          <p><a href={exam.applyLink} target="_blank" rel="noopener noreferrer">Apply Here</a></p>
        </div>
      ))}
    </div>
  );

  const renderJobs = () => (
    <div className="jobs-container">
      {jobsData.map((job, idx) => (
        <div key={idx} className="card">
          <h4>{job.name}</h4>
          <p>{job.description}</p>
          <p><strong>Eligibility:</strong> {job.eligibility}</p>
          <p><a href={job.applyLink} target="_blank" rel="noopener noreferrer">Apply Here</a></p>
        </div>
      ))}
    </div>
  );

  const renderInterests = () => (
    <div className="interests-container">
      {interestsData.map((interest, idx) => (
        <div key={idx} className="card">
          <h4>{interest.name}</h4>
          <p>{interest.description}</p>
        </div>
      ))}
    </div>
  );

  const renderContact = () => (
    <div className="contact-support">
      <h3>Contact Support</h3>
      <p>Email: <a href="mailto:siddarthakallampalli70@gmail.com">siddarthakallampallli70@gmail.com</a></p>
      <p>Mobile: <a href="tel:91+9502484228">91+9502484228</a></p>
      <textarea placeholder="Describe your issue here..." rows="5" className="contact-textarea" />
    </div>
  );

  return (
    <div className="dashboard">
      <h2 className="dashboard-heading">Career Guidance Portal</h2>
      <div className="tabs">
        <button onClick={() => setSelectedSection('education')}>Education</button>
        <button onClick={() => setSelectedSection('exams')}>Exams</button>
        <button onClick={() => setSelectedSection('jobs')}>Jobs</button>
        <button onClick={() => setSelectedSection('interests')}>Interests</button>
        <button onClick={() => setSelectedSection('contact')}>Contact Support</button>
      </div>

      {selectedSection === 'education' && renderEducation()}
      {selectedSection === 'exams' && renderExams()}
      {selectedSection === 'jobs' && renderJobs()}
      {selectedSection === 'interests' && renderInterests()}
      {selectedSection === 'contact' && renderContact()}

      <button className="download-button" onClick={generatePDF}>Download as PDF</button>
    </div>
  );
}

export default Dashboard;
