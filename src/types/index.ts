export interface Patient {
  id: string
  fileNumber: string
  firstName: string
  lastName: string
  tcNumber: string
  birthDate: string
  gender: 'Erkek' | 'Kadın'
  bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | '0+' | '0-' | 'O+' | 'O-'
  phone: string
  email?: string
  address: string
  emergencyContact: {
    name: string
    phone: string
    relation: string
  } | string
  emergencyPhone?: string
  allergies: Allergy[]
  chronicDiseases: string[]
  surgeries: Surgery[]
  createdAt: string
  updatedAt: string
  status: 'Active' | 'Inactive' | 'Critical'
  photo?: string
  avatar?: string
  vitalSigns?: VitalSigns
}

export interface Allergy {
  id: string
  name: string
  allergen?: string
  severity: 'Low' | 'Medium' | 'High' | 'Critical'
  description?: string
}

export interface Surgery {
  id: string
  name: string
  date: string
  hospital: string
  doctor: string
  notes?: string
}

export interface Examination {
  id: string
  patientId: string
  date: string
  doctor: string
  complaint: string
  diagnosis: string
  treatment: string
  vitalSigns: VitalSigns
  notes?: string
}

export interface VitalSigns {
  temperature: number // °C
  bloodPressure: {
    systolic: number
    diastolic: number
  }
  heartRate: number // bpm
  respiratoryRate?: number // /min
  oxygenSaturation: number // %
  weight: number // kg
  height: number // cm
  bmi?: number
  recordedAt?: string
}

export interface LabResult {
  id: string
  patientId: string
  testName: string
  date: string
  status: 'Pending' | 'Completed' | 'Tamamlandı' | 'Normal' | 'Abnormal'
  doctor: string
  results: {
    parameter: string
    value: number
    unit: string
    normalRange: string
    isAbnormal: boolean
  }[]
}

export interface LabValue {
  parameter: string
  value: number | string
  unit: string
  normalRange: string
  isAbnormal: boolean
}

export interface Prescription {
  id: string
  patientId: string
  date: string
  doctor: string
  medications: Medication[]
  status?: string
  notes?: string
}

export interface Medication {
  id: string
  name: string
  dosage: string
  frequency: string
  duration: string
  instructions?: string
  startDate: string
  endDate: string
}

export interface Document {
  id: string
  patientId: string
  name: string
  type: 'PDF' | 'Image' | 'Other'
  url: string
  uploadDate: string
  size: number
}

export interface DashboardStats {
  totalPatients: number
  activePatients: number
  criticalPatients: number
  newPatientsThisMonth: number
  totalAppointments: number
  todayAppointments: number
  pendingTests: number
  completedTests: number
  newRegistrations: number
  criticalAlerts: number
}

export interface ChartData {
  date: string
  patients: number
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  date: string
  time: string
  doctor: string
  department: string
  status: 'Onaylandı' | 'Beklemede' | 'İptal' | 'Tamamlandı'
  type: string
  notes?: string
}

export interface Report {
  id: string
  title: string
  type: string
  date: string
  doctor: string
  department: string
  status: string
}