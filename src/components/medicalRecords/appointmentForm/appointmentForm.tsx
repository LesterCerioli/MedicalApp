"use client";
import React from "react";
import * as S from "./styles";
import MedicationTable, { MedicationRow } from "../medicationTable/medicationTable";
import { Appointment } from "../createmedicalRecordForm/medicalRecordForm"; // Import Appointment interface

interface AppointmentFormProps {
  appointment: Appointment;
  onAppointmentChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, appointmentId: string) => void;
  onMedicationsChange: (medications: MedicationRow[], appointmentId: string) => void;
  appointmentNumber: number; // New prop
}

const AppointmentForm: React.FC<AppointmentFormProps> = ({ appointment, onAppointmentChange, onMedicationsChange, appointmentNumber }) => {

  // Create a specific handler for medications that already knows the appointment ID
  const handleSetMedications = (meds: MedicationRow[]) => {
    onMedicationsChange(meds, appointment.id);
  };

  return (
    <>
      {/* This S.FieldGroup is part of the parent form's layout, keep it if it's for overall structure */}
      {/* Or remove if AppointmentForm should be self-contained without assuming parent S.FieldGroup */}
      <S.FieldGroup style={{ flexBasis: '100%', marginBottom: '1rem' }}>
        <h2>Appointment {appointmentNumber}</h2> {/* Updated heading */}
      </S.FieldGroup>

      <S.FieldGroup>
        <label htmlFor="appointmentDate">Appointment Date:</label>
        <input
          type="date"
          id="appointmentDate"
          name="appointmentDate"
          value={appointment.appointmentDate}
          onChange={(e) => onAppointmentChange(e, appointment.id)}
          required
        />
      </S.FieldGroup>

      <S.FieldGroup>
        <label htmlFor="startTime">Start Time:</label>
        <input
          type="time"
          id="startTime"
          name="startTime"
          value={appointment.startTime}
          onChange={(e) => onAppointmentChange(e, appointment.id)}
          required
        />
      </S.FieldGroup>

      <S.FieldGroup>
        <label htmlFor="endTime">End Time:</label>
        <input
          type="time"
          id="endTime"
          name="endTime"
          value={appointment.endTime}
          onChange={(e) => onAppointmentChange(e, appointment.id)}
          required
        />
      </S.FieldGroup>

      <S.FieldGroup>
        <label htmlFor="diagnosis">Diagnosis (and Symptoms):</label>
        <textarea
          id="diagnosis"
          name="diagnosis"
          value={appointment.diagnosis}
          onChange={(e) => onAppointmentChange(e, appointment.id)}
        />
      </S.FieldGroup>

      <S.FieldGroup>
        <label htmlFor="treatment">Treatment Plan:</label>
        <textarea
          id="treatment"
          name="treatment"
          value={appointment.treatment}
          onChange={(e) => onAppointmentChange(e, appointment.id)}
        />
      </S.FieldGroup>

      <S.FieldGroup>
        <label htmlFor="additionalNotes">Additional Notes:</label>
        <textarea
          id="additionalNotes"
          name="additionalNotes"
          value={appointment.additionalNotes || ""}
          onChange={(e) => onAppointmentChange(e, appointment.id)}
        />
      </S.FieldGroup>

      {/* MedicationTable Section */}
      <S.FieldGroup style={{ flexBasis: '100%', marginTop: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', color: '#333' }}>Medications</h3>
        <MedicationTable
          medications={appointment.medications}
          setMedications={handleSetMedications} // Pass the correctly scoped handler
        />
      </S.FieldGroup>
    </>
  );
};

export default AppointmentForm;
