import React, { useState } from 'react';
import { UserCheck, Users, Clock, Phone, MapPin, Droplets, Calendar, Pill, AlertTriangle, FileText, LogOut, Search } from 'lucide-react';
import { mockDoctors, mockPatients } from '../data/mockData';

interface DoctorDashboardProps {
  doctorId: string;
  onLogout: () => void;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ doctorId, onLogout }) => {
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const doctor = mockDoctors.find(d => d.id === doctorId);
  
  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!doctor) {
    return <div>Doctor not found</div>;
  }

  const selectedPatientData = selectedPatient ? mockPatients.find(p => p.id === selectedPatient) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Dr. Dashboard - {doctor.name}</h1>
                <p className="text-sm text-gray-600">{doctor.specialization}</p>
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
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Doctor Information & Patient List */}
          <div className="lg:col-span-1 space-y-6">
            {/* Doctor Profile */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="w-5 h-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
              </div>
              
              <div className="space-y-3 text-sm">
                <div>
                  <label className="block text-gray-600">Specialization</label>
                  <p className="font-medium text-gray-900">{doctor.specialization}</p>
                </div>
                <div>
                  <label className="block text-gray-600">Experience</label>
                  <p className="font-medium text-gray-900">{doctor.experience} years</p>
                </div>
                <div>
                  <label className="block text-gray-600">Department</label>
                  <p className="font-medium text-gray-900">{doctor.department}</p>
                </div>
                <div>
                  <label className="block text-gray-600">Hours</label>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <p className="font-medium text-gray-900">{doctor.consultationHours}</p>
                  </div>
                </div>
                <div>
                  <label className="block text-gray-600">Phone</label>
                  <p className="font-medium text-gray-900">{doctor.phoneNumber}</p>
                </div>
              </div>
            </div>

            {/* Patient Search */}
            <div className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <Users className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">All Patients</h3>
              </div>
              
              <div className="relative mb-3">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredPatients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient.id)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      selectedPatient === patient.id
                        ? 'bg-blue-50 border-blue-200 border'
                        : 'hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    <div className="font-medium text-sm text-gray-900">{patient.name}</div>
                    <div className="text-xs text-gray-600">{patient.age}y, {patient.gender}</div>
                    <div className="text-xs text-gray-500">{patient.bloodGroup}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="lg:col-span-3">
            {selectedPatientData ? (
              <div className="space-y-6">
                {/* Patient Header */}
                <div className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedPatientData.name}</h2>
                      <p className="text-gray-600">{selectedPatientData.age} years old • {selectedPatientData.gender}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-lg font-semibold text-red-600">
                        <Droplets className="w-5 h-5" />
                        {selectedPatientData.bloodGroup}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Personal & Contact Info */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <p className="text-gray-900">{selectedPatientData.phoneNumber}</p>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <p className="text-gray-900">{selectedPatientData.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                        <div className="flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                          <p className="text-gray-900">{selectedPatientData.address}</p>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Emergency Contact</label>
                        <p className="text-gray-900">{selectedPatientData.emergencyContact}</p>
                      </div>
                    </div>
                  </div>

                  {/* Appointments */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900">Appointments</h3>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Last Visit</label>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-500" />
                          <p className="text-gray-900 font-medium">{selectedPatientData.lastVisit}</p>
                        </div>
                      </div>
                      {selectedPatientData.nextAppointment && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Next Appointment</label>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-green-600" />
                            <p className="text-green-700 font-medium">{selectedPatientData.nextAppointment}</p>
                          </div>
                        </div>
                      )}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Doctor</label>
                        <p className="text-gray-900 font-medium">{selectedPatientData.assignedDoctor}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Medical History */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900">Medical History</h3>
                    </div>
                    
                    <ul className="space-y-2">
                      {selectedPatientData.medicalHistory.map((condition, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          {condition}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Current Medications */}
                  <div className="bg-white rounded-xl shadow-sm p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Pill className="w-5 h-5 text-green-600" />
                      <h3 className="text-lg font-semibold text-gray-900">Current Medications</h3>
                    </div>
                    
                    <ul className="space-y-2">
                      {selectedPatientData.currentMedications.map((medication, index) => (
                        <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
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
                      {selectedPatientData.allergies.map((allergy, index) => (
                        <li key={index} className="text-sm text-red-700 flex items-start gap-2">
                          <div className="w-2 h-2 bg-red-600 rounded-full mt-2 flex-shrink-0"></div>
                          {allergy}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Patient</h3>
                <p className="text-gray-600">Choose a patient from the list to view their detailed information</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;