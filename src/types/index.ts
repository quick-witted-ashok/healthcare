export interface Patient {
  id: string;
  name: string;
  email: string;
  password: string;
  age: number;
  gender: 'Male' | 'Female';
  phoneNumber: string;
  address: string;
  bloodGroup: string;
  emergencyContact: string;
  medicalHistory: string[];
  currentMedications: string[];
  allergies: string[];
  lastVisit: string;
  nextAppointment?: string;
  assignedDoctor: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  password: string;
  specialization: string;
  phoneNumber: string;
  experience: number;
  qualification: string;
  department: string;
  consultationHours: string;
  patients: string[];
}

export interface User {
  id: string;
  name: string;
  role: 'doctor' | 'patient';
}