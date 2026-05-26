import React from 'react';
import { PatientRecordV2 } from '@/types/medicalRecords';
import * as S from './styles';

interface PatientSidebarProps {
  patient: PatientRecordV2;
  onAddNewAppointmentClick: () => void;
}

const PatientSidebar: React.FC<PatientSidebarProps> = ({ patient, onAddNewAppointmentClick }) => {
  return (
    <S.SidebarContainer>
      <S.SummarySection>
        <h3>Patient Summary</h3>
        <p><strong>Name:</strong> {patient.patientName}</p>
        <p><strong>ID:</strong> {patient.patientId}</p>
        <p><strong>Age:</strong> {patient.age}</p>
        <p><strong>Gender:</strong> {patient.gender}</p>
      </S.SummarySection>
      <S.AddAppointmentButton onClick={onAddNewAppointmentClick} data-testid="add-appointment-button">
        Add New Appointment
      </S.AddAppointmentButton>
    </S.SidebarContainer>
  );
};

export default PatientSidebar;