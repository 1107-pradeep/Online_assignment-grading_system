import { Route, Routes } from 'react-router-dom';
import Login from './Components/Login';
import MentorDashboard from './Components/MentorDashboard';
import StudentDashboard from './Components/StudentDashboard';
import React from 'react';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/mentor" element={<MentorDashboard />} />
      <Route path="/student" element={<StudentDashboard />} />
    </Routes>
  );
}

export default App;



