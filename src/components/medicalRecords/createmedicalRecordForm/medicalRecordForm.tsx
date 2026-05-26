"use client";
import React, { useState, useEffect } from "react";
import * as S from "./styles";
import AppointmentForm from "../appointmentForm/appointmentForm";
import { MedicationRow } from "../medicationTable/medicationTable"; // Import MedicationRow
import { generatePatientId } from "../../../utils/idGenerators"; // Import generatePatientId
import { useRouter } from "next/navigation";


export interface Appointment {
  id: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  diagnosis: string; 
  treatment: string;
  medications: MedicationRow[];
  additionalNotes?: string;
}

export interface PatientMedicalRecord {
  patientId: string;
  patientName: string;
  dateOfBirth: string;
  gender: string;
  age: string;
  weight: string;
  height: string;
  medicalHistory: string; // Patient-level medical history
  appointments: Appointment[];
}

const CreateMedicalRecordForm: React.FC = () => {
    const [currentRecord, setCurrentRecord] = useState<PatientMedicalRecord | null>(null);
    const [savedRecords, setSavedRecords] = useState<PatientMedicalRecord[]>([]);
    const router = useRouter();

    const initializeNewRecord = () => {
      const newPatientId = generatePatientId();
      return {
        patientId: newPatientId, // Overwrite with new ID
        patientName: "",
        dateOfBirth: "",
        gender: "",
        age: "",
        weight: "",
        height: "",
        medicalHistory: "",
        appointments: [
          {
            id: Date.now().toString(),
            appointmentDate: "",
            startTime: "",
            endTime: "",
            diagnosis: "",
            treatment: "",
            medications: [],
            additionalNotes: "",
          },
        ],
      };
    };

    useEffect(() => {
      setCurrentRecord(initializeNewRecord());
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setCurrentRecord(prev => prev ? { ...prev, [name]: value } : null);
    };

    const handleAppointmentChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, appointmentId: string) => {
      const { name, value } = e.target;
      setCurrentRecord(prev => {
        if (!prev) return null;
        return {
          ...prev,
          appointments: prev.appointments.map(app =>
            app.id === appointmentId ? { ...app, [name]: value } : app
          ),
        };
      });
    };

    const setMedications = (updatedMedications: MedicationRow[], appointmentId: string) => {
      setCurrentRecord(prev => {
        if (!prev) return null;
        return {
          ...prev,
          appointments: prev.appointments.map(app =>
            app.id === appointmentId ? { ...app, medications: updatedMedications } : app
          ),
        };
      });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (currentRecord) {
          setSavedRecords(prevRecords => {
            const existingRecordIndex = prevRecords.findIndex(r => r.patientId === currentRecord.patientId);
            if (existingRecordIndex > -1) {
              const updatedRecords = [...prevRecords];
              updatedRecords[existingRecordIndex] = currentRecord;
              console.log("Record updated:", currentRecord);
              return updatedRecords;
            } else {
              console.log("New record saved:", currentRecord);
              return [...prevRecords, currentRecord];
            }
          });
          setCurrentRecord(initializeNewRecord()); // Reset for a new record
        }
    };

    const handleCancel = () => {
      setCurrentRecord(initializeNewRecord());
      router.back(); 
      
    };

    if (!currentRecord) {
        return <p>Loading record...</p>; // Or some other loading indicator
    }

    const addNewAppointment = () => {
      setCurrentRecord(prev => {
        if (!prev) return null;
        const newAppointmentEntry: Appointment = { // Renamed to avoid conflict with Appointment interface
          id: Date.now().toString(),
          appointmentDate: "",
          startTime: "",
          endTime: "",
          diagnosis: "",
          treatment: "",
          medications: [],
          additionalNotes: "",
        };
        return {
          ...prev,
          appointments: [...prev.appointments, newAppointmentEntry],
        };
      });
    };

    return (
        <S.Container>
            <S.Form onSubmit={handleSubmit}>
                <h1>Medical Record</h1>
                
                <S.FieldGroup>
                    <label htmlFor="patientName">Patient Name:</label>
                    <input
                        type="text"
                        id="patientName"
                        name="patientName"
                        value={currentRecord.patientName}
                        onChange={handleChange}
                        disabled={currentRecord.appointments.length > 1}
                        required
                    />
                </S.FieldGroup>

                <S.FieldGroup>
                    <label htmlFor="dateOfBirth">Date of Birth:</label>
                    <input
                        type="date"
                        id="dateOfBirth"
                        name="dateOfBirth"
                        value={currentRecord.dateOfBirth}
                        onChange={handleChange}
                        disabled={currentRecord.appointments.length > 1}
                        required
                    />
                </S.FieldGroup>

                <S.FieldGroup>
                    <label htmlFor="gender">Gender:</label>
                    <select
                        id="gender"
                        name="gender"
                        value={currentRecord.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                </S.FieldGroup>

                <S.FieldGroup>
                    <label htmlFor="age">Age:</label>
                    <input
                        type="number"
                        id="age"
                        name="age"
                        value={currentRecord.age}
                        onChange={handleChange}
                        required
                    />
                </S.FieldGroup>

                <S.FieldGroup>
                    <label htmlFor="patientId">Patient ID:</label>
                    <input
                        type="text"
                        id="patientId"
                        name="patientId"
                        value={currentRecord.patientId}
                        readOnly
                    />
                </S.FieldGroup>

                <S.FieldGroup>
                    <label htmlFor="weight">Weight (kg):</label>
                    <input
                        type="number"
                        id="weight"
                        name="weight"
                        value={currentRecord.weight}
                        onChange={handleChange}
                    />
                </S.FieldGroup>

                <S.FieldGroup>
                    <label htmlFor="height">Height (cm):</label>
                    <input
                        type="number"
                        id="height"
                        name="height"
                        value={currentRecord.height}
                        onChange={handleChange}
                    />
                </S.FieldGroup>

                <S.FieldGroup>
                    <label htmlFor="medicalHistory">Medical History:</label>
                    <textarea
                        id="medicalHistory"
                        name="medicalHistory"
                        value={currentRecord.medicalHistory}
                        onChange={handleChange}
                    />
                </S.FieldGroup>
                
                
                {currentRecord.appointments.map((appointment, index) => (
                  <div key={appointment.id} style={{ width: '100%', borderTop: index > 0 ? '2px solid #4f98a0' : 'none', marginTop: index > 0 ? '2rem' : '0', paddingTop: index > 0 ? '2rem' : '0' }}>
                    <AppointmentForm
                      appointment={appointment}
                      onAppointmentChange={handleAppointmentChange} // handleAppointmentChange already takes (event, appointmentId)
                      onMedicationsChange={setMedications} // setMedications already takes (meds, appointmentId)
                      appointmentNumber={index + 1}
                    />
                  </div>
                ))}

                <S.FieldGroup style={{ flexBasis: '100%', marginTop: '1rem' }}>
                  <S.Button type="button" onClick={addNewAppointment} style={{maxWidth: '250px', background: '#5cb85c'}}>
                    Add New Appointment
                  </S.Button>
                </S.FieldGroup>

                <S.FieldGroup style={{ flexBasis: '100%', marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                  <S.Button type="submit">Save Medical Record</S.Button>
                  <S.Button type="button" onClick={handleCancel} style={{ backgroundColor: '#6c757d', color: 'white' }}>
                    Cancel
                  </S.Button>
                </S.FieldGroup>
            </S.Form>
        </S.Container>
    );
};

export default CreateMedicalRecordForm;