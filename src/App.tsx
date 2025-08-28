import React, { useState } from 'react';
import LoginPage from './components/LoginPage';
import PatientDashboard from './components/PatientDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import { User } from './types';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (currentUser.role === 'patient') {
    return <PatientDashboard patientId={currentUser.id} onLogout={handleLogout} />;
  }

  if (currentUser.role === 'doctor') {
    return <DoctorDashboard doctorId={currentUser.id} onLogout={handleLogout} />;
  }

  return null;
}

export default App;