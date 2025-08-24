import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage setLoggedIn={setLoggedIn} />} />
        <Route
          path="/dashboard"
          element={loggedIn ? <Dashboard /> : <LoginPage setLoggedIn={setLoggedIn} />}
        />
      </Routes>
    </Router>
  );
}

export default App;
