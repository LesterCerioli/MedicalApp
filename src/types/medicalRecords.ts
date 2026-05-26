export interface MedicationRow {
  id: string; // Unique ID for each medication entry
  medicationName: string;
  dosage: string;
  schedule: string; // e.g., "3 times a day"
  periodicity: string; // e.g., "Every 8 hours"
}

export interface Appointment {
  id: string; // Unique ID for each appointment
  appointmentDate: string;
  startTime: string;
  endTime: string;
  diagnosis: string;
  treatment: string;
  medications: MedicationRow[];
  additionalNotes?: string;
}

// This will be the new standard patient record structure
export interface PatientRecordV2 {
  patientId: string; // Format: ABDS734234 (auto-generated if new)
  patientName: string;
  dateOfBirth: string;
  gender: string; // Male, Female, Other
  age: string; // Calculated or input
  weight: string; // e.g., "70kg"
  height: string; // e.g., "175cm"
  medicalHistory?: string; // General medical history notes for the patient
  appointments: Appointment[];
}
