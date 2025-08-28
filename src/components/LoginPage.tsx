import React, { useState } from 'react';
import { Stethoscope, User, Lock, UserCheck, Shield } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: { id: string; name: string; role: 'doctor' | 'patient' }) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState<'doctor' | 'patient'>('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock authentication - in real app, this would be API calls
    if (selectedRole === 'patient') {
      const patient = mockPatients.find(p => p.email === email && p.password === password);
      if (patient) {
        onLogin({ id: patient.id, name: patient.name, role: 'patient' });
      } else {
        setError('Invalid patient credentials');
      }
    } else {
      const doctor = mockDoctors.find(d => d.email === email && d.password === password);
      if (doctor) {
        onLogin({ id: doctor.id, name: doctor.name, role: 'doctor' });
      } else {
        setError('Invalid doctor credentials');
      }
    }
  };

  // Demo credentials display
  const demoCredentials = selectedRole === 'patient' 
    ? { email: 'sarah.johnson@email.com', password: 'patient123' }
    : { email: 'dr.smith@hospital.com', password: 'doctor123' };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Stethoscope className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">MediCare Portal</h1>
          <p className="text-gray-600 mt-2">Secure access to your healthcare information</p>
        </div>

        {/* Role Selection */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 text-center">Select Your Role</h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setSelectedRole('patient')}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedRole === 'patient'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <User className="w-6 h-6 mx-auto mb-2" />
              <div className="font-medium">Patient</div>
            </button>
            <button
              type="button"
              onClick={() => setSelectedRole('doctor')}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedRole === 'doctor'
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <UserCheck className="w-6 h-6 mx-auto mb-2" />
              <div className="font-medium">Doctor</div>
            </button>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <Shield className="w-5 h-5" />
              Sign In as {selectedRole === 'doctor' ? 'Doctor' : 'Patient'}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Demo Credentials ({selectedRole}):</h3>
            <p className="text-sm text-gray-600">Email: {demoCredentials.email}</p>
            <p className="text-sm text-gray-600">Password: {demoCredentials.password}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Mock data imports
const mockPatients = [
  {
    id: 'p001',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    password: 'patient123',
  },
];

const mockDoctors = [
  {
    id: 'd001',
    name: 'Dr. Michael Smith',
    email: 'dr.smith@hospital.com',
    password: 'doctor123',
  },
];

export default LoginPage;