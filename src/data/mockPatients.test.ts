import {
  getAllPatients,
  getPatientById,
  addAppointmentToPatient,
  resetMockData
} from './mockPatients';
import { PatientRecordV2, Appointment } from '../types/medicalRecords'; // Adjust path as needed if @/ doesn't work in test env

describe('Mock Data Service - mockPatients', () => {
  beforeEach(() => {
    resetMockData(); // Ensures a clean slate for each test
  });

  describe('getAllPatients', () => {
    it('should return an array of patients', async () => {
      const patients = await getAllPatients();
      expect(Array.isArray(patients)).toBe(true);
    });

    it('should return 25 patients initially', async () => {
      const patients = await getAllPatients();
      expect(patients.length).toBe(25);
    });

    it('should return a deep copy of the patient data, not a reference', async () => {
      const patients1 = await getAllPatients();
      const firstPatientOriginalId = patients1[0].patientId;

      // Try to modify the returned array/objects
      patients1[0].patientId = "MODIFIED_ID";
      patients1[0].appointments.push({} as Appointment); // Add a dummy appointment

      const patients2 = await getAllPatients();
      // Check if the original data store was affected
      expect(patients2[0].patientId).toBe(firstPatientOriginalId);
      expect(patients2.find(p=>p.patientId === firstPatientOriginalId)?.appointments.length)
        .not.toBe(patients1.find(p=>p.patientId === "MODIFIED_ID")?.appointments.length);
    });
  });

  describe('getPatientById', () => {
    it('should return the correct patient object for a valid ID', async () => {
      const allPatients = await getAllPatients();
      const knownPatientId = allPatients[0].patientId;
      const patient = await getPatientById(knownPatientId);

      expect(patient).toBeDefined();
      expect(patient?.patientId).toBe(knownPatientId);
      expect(patient?.patientName).toBe(allPatients[0].patientName);
    });

    it('should return undefined for a non-existent ID', async () => {
      const patient = await getPatientById('NON_EXISTENT_ID');
      expect(patient).toBeUndefined();
    });

    it('should return a deep copy of the patient, not a reference', async () => {
      const allPatients = await getAllPatients();
      const knownPatientId = allPatients[0].patientId;
      const patient1 = await getPatientById(knownPatientId) as PatientRecordV2;

      patient1.patientName = "Modified Name";
      patient1.appointments.push({} as Appointment);

      const patient2 = await getPatientById(knownPatientId) as PatientRecordV2;
      expect(patient2.patientName).not.toBe("Modified Name");
      expect(patient2.appointments.length).not.toBe(patient1.appointments.length);
    });
  });

  describe('addAppointmentToPatient', () => {
    it('should add an appointment to the specified patient and return the new appointment', async () => {
      const allPatients = await getAllPatients();
      const targetPatientId = allPatients[0].patientId;
      const initialAppointmentCount = allPatients[0].appointments.length;

      const newAppointmentData: Omit<Appointment, 'id'> = {
        appointmentDate: '2024-10-15',
        startTime: '10:00',
        endTime: '10:30',
        diagnosis: 'Test Diagnosis for Add',
        treatment: 'Test Treatment',
        medications: [],
      };

      const addedAppointment = await addAppointmentToPatient(targetPatientId, newAppointmentData);

      expect(addedAppointment).toBeDefined();
      expect(addedAppointment.id).toBeDefined();
      expect(addedAppointment.diagnosis).toBe('Test Diagnosis for Add');

      const updatedPatient = await getPatientById(targetPatientId);
      expect(updatedPatient?.appointments.length).toBe(initialAppointmentCount + 1);
      const foundAppointment = updatedPatient?.appointments.find(app => app.id === addedAppointment.id);
      expect(foundAppointment?.diagnosis).toBe('Test Diagnosis for Add');
    });

    it('should throw an error if trying to add an appointment to a non-existent patient', async () => {
      const newAppointmentData: Omit<Appointment, 'id'> = {
        appointmentDate: '2024-10-15',
        startTime: '10:00',
        endTime: '10:30',
        diagnosis: 'Test Diagnosis',
        treatment: 'Test Treatment',
        medications: [],
      };

      await expect(addAppointmentToPatient('NON_EXISTENT_ID', newAppointmentData))
        .rejects
        .toThrow('Patient not found');
    });
  });
});
