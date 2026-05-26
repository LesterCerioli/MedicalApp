import { PatientRecordV2, Appointment, MedicationRow } from '@/types/medicalRecords';
import { generatePatientId } from '@/utils/idGenerators';

const MOCK_NAMES = ["John Doe", "Jane Smith", "Alice Johnson", "Bob Brown", "Charlie Davis", "Diana Green", "Ethan Hunt", "Fiona Apple", "George King", "Helen Queen"];
const MOCK_GENDERS = ["Male", "Female", "Other"];
const MOCK_DIAGNOSES = ["Common Cold", "Flu", "Sprained Ankle", "Migraine", "Allergic Reaction", "Routine Checkup"];
const MOCK_TREATMENTS = ["Rest and fluids", "Tamiflu", "Ice and elevation", "Sumatriptan", "Antihistamines", "Follow-up in 1 year"];
const MOCK_MED_NAMES = ["Paracetamol", "Ibuprofen", "Amoxicillin", "Loratadine", "Sumatriptan", "Aspirin"];
const MOCK_DOSAGES = ["500mg", "200mg", "250mg", "10mg", "50mg", "100mg"];
const MOCK_SCHEDULES = ["As needed", "Twice a day", "Three times a day", "Once daily"];
const MOCK_PERIODICITIES = ["Every 4-6 hours", "Every 12 hours", "Every 8 hours", "Daily in morning"];

let appointmentIdCounter = 1;
let medicationIdCounter = 1;

const generateMockMedications = (count: number): MedicationRow[] => {
  const medications: MedicationRow[] = [];
  for (let i = 0; i < count; i++) {
    medications.push({
      id: `med-${medicationIdCounter++}`,
      medicationName: MOCK_MED_NAMES[Math.floor(Math.random() * MOCK_MED_NAMES.length)],
      dosage: MOCK_DOSAGES[Math.floor(Math.random() * MOCK_DOSAGES.length)],
      schedule: MOCK_SCHEDULES[Math.floor(Math.random() * MOCK_SCHEDULES.length)],
      periodicity: MOCK_PERIODICITIES[Math.floor(Math.random() * MOCK_PERIODICITIES.length)],
    });
  }
  return medications;
};

const generateMockAppointments = (count: number): Appointment[] => {
  const appointments: Appointment[] = [];
  const baseDate = new Date(2023, 0, 1);

  for (let i = 0; i < count; i++) {
    const appointmentDate = new Date(baseDate.getTime() + Math.random() * (365 * 2 * 24 * 60 * 60 * 1000));
    const startTimeHour = Math.floor(Math.random() * 9) + 8;
    const endTimeHour = startTimeHour + Math.floor(Math.random() * 2) + 1;

    appointments.push({
      id: `appt-${appointmentIdCounter++}`,
      appointmentDate: appointmentDate.toISOString().split('T')[0],
      startTime: `${String(startTimeHour).padStart(2, '0')}:00`,
      endTime: `${String(endTimeHour).padStart(2, '0')}:00`,
      diagnosis: MOCK_DIAGNOSES[Math.floor(Math.random() * MOCK_DIAGNOSES.length)],
      treatment: MOCK_TREATMENTS[Math.floor(Math.random() * MOCK_TREATMENTS.length)],
      medications: generateMockMedications(Math.floor(Math.random() * 3)),
      additionalNotes: `Patient reported feeling ${Math.random() > 0.5 ? 'better' : 'the same'}.`,
    });
  }
  return appointments;
};

// This function is now internal to this module
const generateMockPatientRecordV2 = (): PatientRecordV2 => {
  const dobYear = Math.floor(Math.random() * 50) + 1950;
  const dobMonth = Math.floor(Math.random() * 12) + 1;
  const dobDay = Math.floor(Math.random() * 28) + 1;
  const age = new Date().getFullYear() - dobYear;

  return {
    patientId: generatePatientId(),
    patientName: MOCK_NAMES[Math.floor(Math.random() * MOCK_NAMES.length)],
    dateOfBirth: `${dobYear}-${String(dobMonth).padStart(2, '0')}-${String(dobDay).padStart(2, '0')}`,
    gender: MOCK_GENDERS[Math.floor(Math.random() * MOCK_GENDERS.length)],
    age: age.toString(),
    weight: `${Math.floor(Math.random() * 80) + 50}kg`,
    height: `${Math.floor(Math.random() * 60) + 140}cm`,
    medicalHistory: `Patient has a history of ${Math.random() > 0.7 ? 'hypertension' : (Math.random() > 0.4 ? 'asthma' : 'seasonal allergies')}.`,
    appointments: generateMockAppointments(Math.floor(Math.random() * 3) + 1),
  };
};

// Initialize the internal store of mock data
let internalMockPatientData: PatientRecordV2[] = Array.from({ length: 25 }, generateMockPatientRecordV2);

// Function to reset mock data if needed during testing or development
export const resetMockData = () => {
  appointmentIdCounter = 1;
  medicationIdCounter = 1;
  // Re-seed the patient IDs as well by creating new patient records
  internalMockPatientData = Array.from({ length: 25 }, generateMockPatientRecordV2);
  console.log("MockService: Data reset");
};

export const getAllPatients = async (): Promise<PatientRecordV2[]> => {
  console.log("MockService: getAllPatients called");
  await new Promise(resolve => setTimeout(resolve, 300));
  return JSON.parse(JSON.stringify(internalMockPatientData));
};

export const getPatientById = async (id: string): Promise<PatientRecordV2 | undefined> => {
  console.log(`MockService: getPatientById called for ID: ${id}`);
  await new Promise(resolve => setTimeout(resolve, 300));
  const patient = internalMockPatientData.find(p => p.patientId === id);
  return patient ? JSON.parse(JSON.stringify(patient)) : undefined;
};

export const addAppointmentToPatient = async (
  patientId: string,
  newAppointmentData: Omit<Appointment, 'id'>
): Promise<Appointment> => {
  console.log(`MockService: addAppointmentToPatient called for patient ID: ${patientId}`);
  await new Promise(resolve => setTimeout(resolve, 300));

  const patientIndex = internalMockPatientData.findIndex(p => p.patientId === patientId);
  if (patientIndex === -1) {
    console.error(`MockService: Patient with ID ${patientId} not found for adding appointment.`);
    throw new Error('Patient not found');
  }

  const newAppointmentWithId: Appointment = {
    ...newAppointmentData,
    id: `appt-${appointmentIdCounter++}`,
  };

  // Create a new patient object with the new appointment for immutability
  const updatedPatient = {
    ...internalMockPatientData[patientIndex],
    appointments: [...internalMockPatientData[patientIndex].appointments, newAppointmentWithId],
  };

  // Update the internal store by replacing the old patient record with the updated one
  const updatedData = [...internalMockPatientData];
  updatedData[patientIndex] = updatedPatient;
  internalMockPatientData = updatedData;

  console.log(`MockService: Appointment ${newAppointmentWithId.id} added to patient ${patientId}.`);
  return JSON.parse(JSON.stringify(newAppointmentWithId));
};
