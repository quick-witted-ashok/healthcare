import React from 'react';
import { User, Phone, MapPin, Droplets, Clock, Calendar, Pill, AlertTriangle, FileText, LogOut } from 'lucide-react';
import { mockPatients } from '../data/mockData';

interface PatientDashboardProps {
  patientId: string;
  onLogout: () => void;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({ patientId, onLogout }) => {
  const patient = mockPatients.find(p => p.id === patientId);

  if (!patient) {
    return <div>Patient not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Welcome, {patient.name}</h1>
                <p className="text-sm text-gray-600">Patient Portal</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Personal Information */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-6">
                <User className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <p className="text-gray-900">{patient.name}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
                  <p className="text-gray-900">{patient.age} years</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                  <p className="text-gray-900">{patient.gender}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Blood Group</label>
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-red-600" />
                    <p className="text-gray-900 font-medium">{patient.bloodGroup}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-6">
                <Phone className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Contact Information</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <p className="text-gray-900">{patient.phoneNumber}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <p className="text-gray-900">{patient.email}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                    <p className="text-gray-900">{patient.address}</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
                  <p className="text-gray-900">{patient.emergencyContact}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Information Sidebar */}
          <div className="space-y-6">
            {/* Appointments */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Appointments</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Last Visit:</span>
                  <span className="text-gray-900 font-medium">{patient.lastVisit}</span>
                </div>
                {patient.nextAppointment && (
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-green-600" />
                    <span className="text-gray-600">Next:</span>
                    <span className="text-green-700 font-medium">{patient.nextAppointment}</span>
                  </div>
                )}
                <div className="pt-2 border-t">
                  <p className="text-sm text-gray-600">Assigned Doctor</p>
                  <p className="font-medium text-gray-900">{patient.assignedDoctor}</p>
                </div>
              </div>
            </div>

            {/* Current Medications */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <Pill className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Current Medications</h3>
              </div>
              
              <ul className="space-y-2">
                {patient.currentMedications.map((medication, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                    {medication}
                  </li>
                ))}
              </ul>
            </div>

            {/* Allergies */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h3 className="text-lg font-semibold text-gray-900">Allergies</h3>
              </div>
              
              <ul className="space-y-2">
                {patient.allergies.map((allergy, index) => (
                  <li key={index} className="text-sm text-red-700 flex items-start gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                    {allergy}
                  </li>
                ))}
              </ul>
            </div>

            {/* Medical History */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-900">Medical History</h3>
              </div>
              
              <ul className="space-y-2">
                {patient.medicalHistory.map((condition, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                    <div className="w-2 h-2 bg-gray-600 rounded-full mt-2 flex-shrink-0"></div>
                    {condition}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;