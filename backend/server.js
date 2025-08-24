const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Sample users (this would typically come from a database)
const users = [
  { email: 'student@example.com', password: 'password123' }
];

// Sample career data (can be expanded)
const careerData = {
  education: ["Computer Science", "Engineering", "Medicine", "Business"],
  interests: ["Technology", "Healthcare", "Finance", "Education"],
  exams: [
    { name: "JEE", date: "2025-06-01" },
    { name: "NEET", date: "2025-07-15" }
  ],
  jobs: [
    { title: "Software Engineer", company: "Google" },
    { title: "Data Scientist", company: "Amazon" }
  ]
};

// Login route
app.post('/login', (req, res) => {
  console.log('Received login request:', req.body); // Log the incoming data
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    res.json({ success: true, message: 'Login successful' });
  } else {
    res.status(400).json({ success: false, message: 'Invalid credentials' });
  }
});

// Route for career data
app.get('/career-data', (req, res) => {
  res.json(careerData);
});

app.get('/', (req, res) => {
  res.send('Backend is working!');
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
