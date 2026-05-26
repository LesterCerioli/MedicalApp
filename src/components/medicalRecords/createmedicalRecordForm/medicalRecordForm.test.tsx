import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import CreateMedicalRecordForm from './medicalRecordForm'; // Path to your component

// Mock the idGenerators module
jest.mock('../../../utils/idGenerators', () => ({
  generatePatientId: jest.fn(),
}));

// Mock MedicationTable as it's complex and not the focus of these unit tests
jest.mock('../medicationTable/medicationTable', () => {
  // Mocking a functional component
  return jest.fn(({ medications, setMedications }) => (
    <div>
      <button onClick={() => setMedications([...medications, { id: 'new-med', medicationName: 'TestMed', dosage: '', schedule: '', periodicity: '' }])}>
        Mock Add Medication
      </button>
      {medications.map((med: any) => (
        <div key={med.id}>Mocked Medication: {med.medicationName}</div>
      ))}
    </div>
  ));
});


describe('CreateMedicalRecordForm', () => {
  // Helper to set up mock return values for generatePatientId
  const mockGeneratePatientId = require('../../../utils/idGenerators').generatePatientId;
  let patientIdCounter = 1;

  beforeEach(() => {
    // Reset counter and provide a fresh mock implementation for each test
    patientIdCounter = 1;
    mockGeneratePatientId.mockImplementation(() => `ABCD${100000 + patientIdCounter++}`);
  });

  test('initial rendering and Patient ID generation', async () => {
    render(<CreateMedicalRecordForm />);

    // Wait for the component to initialize currentRecord via useEffect
    await waitFor(() => {
      expect(screen.getByLabelText(/Patient ID/i)).toHaveValue('ABCD100001');
    });

    const patientIdField = screen.getByLabelText(/Patient ID/i) as HTMLInputElement;
    expect(patientIdField).toBeInTheDocument();
    expect(patientIdField.value).toMatch(/^[A-Z]{4}[0-9]{6}$/);
    expect(screen.getByText('Appointment 1')).toBeInTheDocument();
  });

  test('adding a new appointment and locking patient fields', async () => {
    render(<CreateMedicalRecordForm />);
    await waitFor(() => expect(screen.getByLabelText(/Patient ID/i)).toHaveValue('ABCD100001'));

    const patientNameInput = screen.getByLabelText(/Patient Name/i) as HTMLInputElement;
    const dateOfBirthInput = screen.getByLabelText(/Date of Birth/i) as HTMLInputElement;
    const weightInput = screen.getByLabelText(/Weight \(kg\)/i) as HTMLInputElement; // Assuming this is the label

    expect(patientNameInput).not.toBeDisabled();
    expect(dateOfBirthInput).not.toBeDisabled();
    expect(weightInput).not.toBeDisabled();

    const addAppointmentButton = screen.getByRole('button', { name: /Add New Appointment/i });
    fireEvent.click(addAppointmentButton);

    await waitFor(() => {
      expect(screen.getByText('Appointment 2')).toBeInTheDocument();
    });

    expect(patientNameInput).toBeDisabled();
    expect(dateOfBirthInput).toBeDisabled();
    expect(weightInput).toBeDisabled();
  });

  test('adding a medication to an appointment', async () => {
    render(<CreateMedicalRecordForm />);
    await waitFor(() => expect(screen.getByLabelText(/Patient ID/i)).toHaveValue('ABCD100001'));

    // Assuming the mock MedicationTable's "Add Medication" button is identifiable
    // This test now relies on the mocked MedicationTable's behavior
    const addMedicationButton = screen.getByRole('button', { name: /Mock Add Medication/i });
    fireEvent.click(addMedicationButton);

    await waitFor(() => {
      expect(screen.getByText('Mocked Medication: TestMed')).toBeInTheDocument();
    });
  });

  test('form submission (Save action) resets the form with a new Patient ID', async () => {
    render(<CreateMedicalRecordForm />);
    await waitFor(() => expect(screen.getByLabelText(/Patient ID/i)).toHaveValue('ABCD100001'));

    const patientNameInput = screen.getByLabelText(/Patient Name/i) as HTMLInputElement;
    fireEvent.change(patientNameInput, { target: { value: 'John Doe' } });
    expect(patientNameInput.value).toBe('John Doe');

    const saveButton = screen.getByRole('button', { name: /Save Medical Record/i });
    fireEvent.click(saveButton);

    // After saving, a new ID should be generated and form fields should be reset.
    // The mock for generatePatientId will provide ABCD100002 for the new record.
    await waitFor(() => {
        expect(screen.getByLabelText(/Patient ID/i)).toHaveValue('ABCD100002');
    });
    expect(patientNameInput.value).toBe(''); // Check if patient name is reset
  });

  test('form cancellation (Cancel action) resets the form with a new Patient ID', async () => {
    render(<CreateMedicalRecordForm />);
    const initialPatientId = 'ABCD100001';
    await waitFor(() => expect(screen.getByLabelText(/Patient ID/i)).toHaveValue(initialPatientId));

    const patientNameInput = screen.getByLabelText(/Patient Name/i) as HTMLInputElement;
    fireEvent.change(patientNameInput, { target: { value: 'Jane Doe' } });
    expect(patientNameInput.value).toBe('Jane Doe');

    const cancelButton = screen.getByRole('button', { name: /Cancel/i });
    fireEvent.click(cancelButton);

    // After cancelling, a new ID should be generated and form fields reset.
    // The mock for generatePatientId will provide ABCD100002 for the new record.
    await waitFor(() => {
        expect(screen.getByLabelText(/Patient ID/i)).toHaveValue('ABCD100002');
    });
    expect(patientNameInput.value).toBe('');
  });
});
