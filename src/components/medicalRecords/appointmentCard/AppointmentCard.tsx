import React from 'react';
import { Appointment, MedicationRow } from '@/types/medicalRecords'; // Adjust path if needed
import * as S from './styles';

interface AppointmentCardProps {
  appointment: Appointment;
  appointmentNumber: number;
}

const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, appointmentNumber }) => {
  return (
    <S.CardContainer data-testid={`appointment-card-${appointmentNumber}`}>
      <S.CardHeader>Appointment {appointmentNumber} ({new Date(appointment.appointmentDate).toLocaleDateString()})</S.CardHeader>
      <S.DetailItem>
        <strong>Time:</strong> {appointment.startTime || 'N/A'} - {appointment.endTime || 'N/A'}
      </S.DetailItem>
      <S.DetailItem><strong>Diagnosis:</strong> {appointment.diagnosis}</S.DetailItem>
      <S.DetailItem><strong>Treatment:</strong> {appointment.treatment || 'N/A'}</S.DetailItem>
      {appointment.additionalNotes && (
        <S.DetailItem><strong>Notes:</strong> {appointment.additionalNotes}</S.DetailItem>
      )}
      {appointment.medications && appointment.medications.length > 0 && (
        <>
          <S.MedicationsTitle>Medications</S.MedicationsTitle>
          <S.MedicationsList>
            {appointment.medications.map((med: MedicationRow) => (
              <li key={med.id}>
                {med.medicationName} ({med.dosage}) - Schedule: {med.schedule}, Periodicity: {med.periodicity}
              </li>
            ))}
          </S.MedicationsList>
        </>
      )}
    </S.CardContainer>
  );
};
export default AppointmentCard;
