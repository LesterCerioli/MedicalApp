import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import NewAppointmentForm from './NewAppointmentForm';
import { MedicationRow } from '@/types/medicalRecords'; // Adjust path as needed

// Mock MedicationTable
jest.mock('../medicationTable/medicationTable', () => {
  // __esModule: true is important for modules with default exports when using jest.fn()
  return {
    __esModule: true,
    default: jest.fn(({ medications, setMedications }: { medications: MedicationRow[], setMedications: (meds: MedicationRow[]) => void }) => (
      <div>
        MockedMedicationTable
        <button onClick={() => setMedications([...medications, { id: 'med-mock-1', medicationName: 'MockTestMed', dosage: '10mg', schedule: 'daily', periodicity: 'morning' }])}>
          Add Mock Medication
        </button>
        {medications.map((m: MedicationRow) => <span key={m.id}>{m.medicationName}</span>)}
      </div>
    )),
  };
});

describe('NewAppointmentForm', () => {
  const mockOnSave = jest.fn();
  const mockOnCancel = jest.fn();
  const patientId = "test-patient-123";

  beforeEach(() => {
    mockOnSave.mockClear();
    mockOnCancel.mockClear();
    // Mock window.alert
    global.alert = jest.fn();
  });

  const renderForm = () => {
    render(
      <NewAppointmentForm
        patientId={patientId}
        onSave={mockOnSave}
        onCancel={mockOnCancel}
      />
    );
  };

  test('renders all form fields and medication table section', () => {
    renderForm();
    expect(screen.getByText('Add New Appointment')).toBeInTheDocument();
    expect(screen.getByLabelText(/Date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Start Time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/End Time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Diagnosis/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Treatment/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Additional Notes/i)).toBeInTheDocument();
    expect(screen.getByText('Medications')).toBeInTheDocument();
    expect(screen.getByText('MockedMedicationTable')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Save Appointment' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument();
  });

  test('allows typing into input fields', () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/Date/i), { target: { value: '2024-08-01' } });
    expect(screen.getByLabelText(/Date/i)).toHaveValue('2024-08-01');

    fireEvent.change(screen.getByLabelText(/Diagnosis/i), { target: { value: 'Test Diagnosis' } });
    expect(screen.getByLabelText(/Diagnosis/i)).toHaveValue('Test Diagnosis');
  });

  test('calls onCancel when Cancel button is clicked', () => {
    renderForm();
    fireEvent.click(screen.getByRole('button', { name: /Cancel/i }));
    expect(mockOnCancel).toHaveBeenCalledTimes(1);
  });

  describe('Save functionality', () => {
    test('shows alert and does not call onSave if diagnosis is empty', () => {
      renderForm();
      fireEvent.change(screen.getByLabelText(/Date/i), { target: { value: '2024-08-01' } });
      fireEvent.click(screen.getByRole('button', { name: /Save Appointment/i }));
      expect(global.alert).toHaveBeenCalledWith('Diagnosis is required.');
      expect(mockOnSave).not.toHaveBeenCalled();
    });

    test('shows alert and does not call onSave if date is empty', () => {
        renderForm();
        fireEvent.change(screen.getByLabelText(/Diagnosis/i), { target: { value: 'Flu' } });
        fireEvent.click(screen.getByRole('button', { name: /Save Appointment/i }));
        expect(global.alert).toHaveBeenCalledWith('Appointment date is required.');
        expect(mockOnSave).not.toHaveBeenCalled();
      });

    test('calls onSave with form data when required fields are filled', () => {
      renderForm();
      const appointmentData = {
        appointmentDate: '2024-08-01',
        startTime: '10:00',
        endTime: '10:30',
        diagnosis: 'Flu Symptoms',
        treatment: 'Rest',
        additionalNotes: 'Patient feels weak.',
        medications: [], // Initially empty, will be populated by mock if button clicked
      };

      fireEvent.change(screen.getByLabelText(/Date/i), { target: { value: appointmentData.appointmentDate } });
      fireEvent.change(screen.getByLabelText(/Start Time/i), { target: { value: appointmentData.startTime } });
      fireEvent.change(screen.getByLabelText(/End Time/i), { target: { value: appointmentData.endTime } });
      fireEvent.change(screen.getByLabelText(/Diagnosis/i), { target: { value: appointmentData.diagnosis } });
      fireEvent.change(screen.getByLabelText(/Treatment/i), { target: { value: appointmentData.treatment } });
      fireEvent.change(screen.getByLabelText(/Additional Notes/i), { target: { value: appointmentData.additionalNotes } });

      // Simulate adding a medication via the mocked MedicationTable
      fireEvent.click(screen.getByRole('button', {name: /Add Mock Medication/i}));

      fireEvent.click(screen.getByRole('button', { name: /Save Appointment/i }));

      expect(global.alert).not.toHaveBeenCalled();
      expect(mockOnSave).toHaveBeenCalledTimes(1);
      expect(mockOnSave).toHaveBeenCalledWith({
        ...appointmentData,
        medications: [{ id: 'med-mock-1', medicationName: 'MockTestMed', dosage: '10mg', schedule: 'daily', periodicity: 'morning' }], // Check if medication was added
      });
    });
  });
});
