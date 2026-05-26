import React, { useState } from 'react';
import { Appointment, MedicationRow } from '@/types/medicalRecords'; // Using @ alias assuming tsconfig paths
import MedicationTable from '../medicationTable/medicationTable';
import * as S from './styles';

interface NewAppointmentFormProps {
  patientId: string;
  onSave: (newAppointmentData: Omit<Appointment, 'id'>) => void;
  onCancel: () => void;
}

const NewAppointmentForm: React.FC<NewAppointmentFormProps> = ({ patientId, onSave, onCancel }) => {
  const [appointmentDate, setAppointmentDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [treatment, setTreatment] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [medications, setMedications] = useState<MedicationRow[]>([]);

  const handleSave = () => {
    if (!diagnosis.trim()) {
      alert('Diagnosis is required.');
      return;
    }
    if (!appointmentDate) {
        alert('Appointment date is required.');
        return;
    }
    onSave({
      appointmentDate,
      startTime,
      endTime,
      diagnosis,
      treatment,
      additionalNotes,
      medications,
    });
  };

  return (
    <S.FormContainer data-testid="new-appointment-form">
      <h3>Add New Appointment</h3>
      <S.FormGroup>
        <label htmlFor="newAppointmentDate">Date</label>
        <input type="date" id="newAppointmentDate" value={appointmentDate} onChange={e => setAppointmentDate(e.target.value)} required />
      </S.FormGroup>
      <S.FormGroup>
        <label htmlFor="newStartTime">Start Time</label>
        <input type="time" id="newStartTime" value={startTime} onChange={e => setStartTime(e.target.value)} />
      </S.FormGroup>
      <S.FormGroup>
        <label htmlFor="newEndTime">End Time</label>
        <input type="time" id="newEndTime" value={endTime} onChange={e => setEndTime(e.target.value)} />
      </S.FormGroup>
      <S.FormGroup>
        <label htmlFor="newDiagnosis">Diagnosis</label>
        <textarea id="newDiagnosis" value={diagnosis} onChange={e => setDiagnosis(e.target.value)} required />
      </S.FormGroup>
      <S.FormGroup>
        <label htmlFor="newTreatment">Treatment</label>
        <textarea id="newTreatment" value={treatment} onChange={e => setTreatment(e.target.value)} />
      </S.FormGroup>
      <S.FormGroup>
        <label htmlFor="newAdditionalNotes">Additional Notes</label>
        <textarea id="newAdditionalNotes" value={additionalNotes} onChange={e => setAdditionalNotes(e.target.value)} />
      </S.FormGroup>

      <h4>Medications</h4>
      <MedicationTable medications={medications} setMedications={setMedications} />

      <S.ButtonGroup>
        <S.ActionButton onClick={onCancel} data-testid="cancel-new-appointment">Cancel</S.ActionButton>
        <S.ActionButton primary onClick={handleSave} data-testid="save-new-appointment">Save Appointment</S.ActionButton>
      </S.ButtonGroup>
    </S.FormContainer>
  );
};
export default NewAppointmentForm;
