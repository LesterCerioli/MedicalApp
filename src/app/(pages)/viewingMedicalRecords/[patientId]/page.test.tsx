import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import PatientDetailPage from './page'; // Assuming 'page.tsx' is the component file
import { PatientRecordV2, Appointment, MedicationRow } from '@/types/medicalRecords'; // For types

// Mock Next.js navigation
jest.mock('next/navigation', () => ({
  useParams: jest.fn(),
  useRouter: jest.fn(() => ({ push: jest.fn() })),
}));

// Mock data service
jest.mock('@/data/mockPatients', () => ({
  getPatientById: jest.fn(),
  addAppointmentToPatient: jest.fn(),
  // resetMockData is not strictly needed here unless tests modify global state in mockPatients
}));

// Mock child components that are not the focus of this test
jest.mock('@/components/medicalRecords/patientSidebar/PatientSidebar', () => {
  return {
    __esModule: true,
    default: jest.fn(({ patient, onAddNewAppointmentClick }) => (
      <div>
        <h3>Mocked PatientSidebar</h3>
        <p>{patient.patientName}</p>
        <button data-testid="add-appointment-button" onClick={onAddNewAppointmentClick}>
          Add New Appointment (Mock)
        </button>
      </div>
    )),
  };
});

jest.mock('@/components/medicalRecords/newAppointmentForm/NewAppointmentForm', () => {
  return {
    __esModule: true,
    default: jest.fn(({ patientId, onSave, onCancel }) => (
      <div data-testid="new-appointment-form-mock">
        <h3>Mocked NewAppointmentForm</h3>
        <button onClick={() => onSave({ appointmentDate: '2024-01-01', diagnosis: 'Test Diagnosis from Mock Form', startTime: '', endTime:'', treatment:'', additionalNotes:'', medications:[] })}>
          Save Mock Appointment
        </button>
        <button onClick={onCancel}>Cancel Mock</button>
      </div>
    )),
  };
});

jest.mock('@/components/medicalRecords/appointmentCard/AppointmentCard', () => {
  return {
    __esModule: true,
    default: jest.fn(({ appointment, appointmentNumber }) => (
      <div data-testid={`appointment-card-mock-${appointmentNumber}`}>
        <h4>Mocked Appointment {appointmentNumber}: {appointment.diagnosis}</h4>
      </div>
    )),
  };
});


describe('PatientDetailPage - Appointment Addition', () => {
  const mockUseParams = require('next/navigation').useParams;
  const mockGetPatientById = require('@/data/mockPatients').getPatientById;
  const mockAddAppointmentToPatient = require('@/data/mockPatients').addAppointmentToPatient;

  const mockPatient: PatientRecordV2 = {
    patientId: 'patient123',
    patientName: 'John Test Doe',
    dateOfBirth: '1990-01-01',
    gender: 'Male',
    age: '34',
    weight: '70kg',
    height: '175cm',
    medicalHistory: 'None relevant',
    appointments: [
      { id: 'appt1', appointmentDate: '2023-10-10', diagnosis: 'Initial Checkup', startTime:'', endTime:'', treatment:'', medications:[] },
    ],
  };

  const newlyAddedAppointment: Appointment = {
    id: 'appt2',
    appointmentDate: '2024-01-01',
    diagnosis: 'Test Diagnosis from Mock Form',
    startTime: '', endTime:'', treatment:'', additionalNotes:'', medications:[]
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockUseParams.mockReturnValue({ patientId: mockPatient.patientId });
  });

  test('allows adding a new appointment and displays it', async () => {
    // Initial load
    mockGetPatientById.mockResolvedValueOnce(JSON.parse(JSON.stringify(mockPatient))); // Deep copy for initial load

    render(<PatientDetailPage />);

    await waitFor(() => {
      expect(screen.getByText('Mocked PatientSidebar')).toBeInTheDocument();
      expect(screen.getByText(mockPatient.patientName)).toBeInTheDocument();
    });
    expect(screen.getByText('Mocked Appointment 1: Initial Checkup')).toBeInTheDocument();

    // Click "Add New Appointment" button in the mocked sidebar
    fireEvent.click(screen.getByTestId('add-appointment-button'));

    await waitFor(() => {
      expect(screen.getByTestId('new-appointment-form-mock')).toBeInTheDocument();
    });

    // Mock the service calls for saving and re-fetching
    mockAddAppointmentToPatient.mockResolvedValueOnce(JSON.parse(JSON.stringify(newlyAddedAppointment)));

    // Prepare the updated patient data for the re-fetch
    const patientAfterAdd = JSON.parse(JSON.stringify(mockPatient));
    patientAfterAdd.appointments.push(newlyAddedAppointment);
    mockGetPatientById.mockResolvedValueOnce(patientAfterAdd);


    // Click "Save Mock Appointment" in the mocked NewAppointmentForm
    fireEvent.click(screen.getByRole('button', { name: /Save Mock Appointment/i }));

    await waitFor(() => {
      expect(mockAddAppointmentToPatient).toHaveBeenCalledWith(
        mockPatient.patientId,
        expect.objectContaining({ diagnosis: 'Test Diagnosis from Mock Form' })
      );
    });

    await waitFor(() => {
      expect(mockGetPatientById).toHaveBeenCalledTimes(2); // Initial load + refresh after save
    });

    // Verify the new appointment is displayed
    await waitFor(() => {
        // Assuming appointments are displayed in reverse order (newest first)
        // and the mocked AppointmentCard shows the diagnosis
        expect(screen.getByText('Mocked Appointment 2: Test Diagnosis from Mock Form')).toBeInTheDocument();
    });

    // Verify the form is hidden
    expect(screen.queryByTestId('new-appointment-form-mock')).not.toBeInTheDocument();
  });

  test('handles error when fetching patient data', async () => {
    mockGetPatientById.mockRejectedValueOnce(new Error('Failed to fetch'));
    render(<PatientDetailPage />);
    await waitFor(() => {
      expect(screen.getByText(/Error: Failed to load patient data./i)).toBeInTheDocument();
    });
  });

  test('handles patient not found', async () => {
    mockGetPatientById.mockResolvedValueOnce(undefined);
    render(<PatientDetailPage />);
    await waitFor(() => {
      expect(screen.getByText(/Error: Patient not found./i)).toBeInTheDocument();
    });
  });

});
