"use client";
import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import styled from 'styled-components'; // Import styled-components
import { PatientRecordV2, Appointment as AppointmentType } from '@/types/medicalRecords';
import { getPatientById, addAppointmentToPatient } from '@/data/mockPatients';
import PatientSidebar from '@/components/medicalRecords/patientSidebar/PatientSidebar';
import NewAppointmentForm from '@/components/medicalRecords/newAppointmentForm/NewAppointmentForm';
import AppointmentCard from '@/components/medicalRecords/appointmentCard/AppointmentCard';
import MedicalPageLayout from '@/components/layouts/medicalPageLayout/MedicalPageLayout'; // New import

const PatientDetailPage: React.FC = () => {
  const params = useParams();
  const patientId = params?.patientId as string | undefined;
  const [patient, setPatient] = useState<PatientRecordV2 | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAddAppointmentForm, setShowAddAppointmentForm] = useState(false);

  const fetchPatientDetails = useCallback(async () => {
    if (patientId) {
      setLoading(true);
      setError(null);
      try {
        const foundPatient = await getPatientById(patientId);
        if (foundPatient) {
          setPatient(foundPatient);
        } else {
          setError('Patient not found.');
        }
      } catch (e) {
        console.error("Error fetching patient by ID:", e);
        setError('Failed to load patient data.');
      } finally {
        setLoading(false);
      }
    } else {
      setError('Patient ID not provided in URL.');
      setLoading(false);
    }
  }, [patientId]);

  useEffect(() => {
    fetchPatientDetails();
  }, [fetchPatientDetails]);

  if (loading) return <div style={{ padding: '20px', color: 'white', fontFamily: 'Arial, sans-serif', backgroundColor: '#333', minHeight: '100vh' }}>Loading patient details...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red', fontFamily: 'Arial, sans-serif', backgroundColor: '#333', minHeight: '100vh' }}>Error: {error}</div>;
  if (!patient) return <div style={{ padding: '20px', color: 'white', fontFamily: 'Arial, sans-serif', backgroundColor: '#333', minHeight: '100vh' }}>Patient data not available.</div>;

  const handleAddNewAppointmentClick = () => {
    setShowAddAppointmentForm(prev => !prev);
    console.log("Add new appointment button clicked, show form state: ", !showAddAppointmentForm);
  };

  const handleSaveNewAppointment = async (newAppointmentData: Omit<AppointmentType, 'id'>) => {
    if (!patientId) return;
    try {
      const savedAppointment = await addAppointmentToPatient(patientId, newAppointmentData);
      console.log('New appointment saved via service:', savedAppointment);
      
      await fetchPatientDetails(); // Re-fetch the patient details
      setShowAddAppointmentForm(false);
    } catch (error) {
      console.error("Failed to save appointment:", error);
      alert("Error saving appointment. Please try again.");
    }
  };

  const handleCancelNewAppointment = () => {
    setShowAddAppointmentForm(false);
  };

  

  const sectionTitleStyle: React.CSSProperties = {
    fontSize: '1.4em',
    color: '#0056b3',
    borderBottom: '2px solid #0056b3',
    paddingBottom: '8px',
    marginBottom: '15px',
  };

  const detailItemStyle: React.CSSProperties = {
    marginBottom: '12px',
    lineHeight: '1.6',
    fontSize: '0.95em',
  };

const PageFlexContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const SidebarWrapper = styled.div`
  width: 320px;
  margin-right: 20px;

  @media (max-width: 768px) {
    width: 100%;
    margin-right: 0;
    margin-bottom: 20px;
  }
`;

const MainContentWrapper = styled.div`
  flex: 1;
  padding: 20px;
  border: 1px solid #d1d9e6;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);

  @media (max-width: 768px) {
    padding: 15px;
  }
`;
  
  return (
    <MedicalPageLayout>
      <PageFlexContainer>
        {/* Sidebar Area */}
        <SidebarWrapper>
          <PatientSidebar
            patient={patient}
            onAddNewAppointmentClick={handleAddNewAppointmentClick}
          />
          {showAddAppointmentForm && (
            <NewAppointmentForm
              patientId={patient.patientId}
              onSave={handleSaveNewAppointment}
              onCancel={handleCancelNewAppointment}
            />
          )}
        </SidebarWrapper>

        {/* Main Content Area */}
        <MainContentWrapper>
          <h2 style={sectionTitleStyle}>Medical History & Appointments</h2>
          <p style={detailItemStyle}><strong>Date of Birth:</strong> {new Date(patient.dateOfBirth).toLocaleDateString()}</p>
          <p style={detailItemStyle}><strong>Weight:</strong> {patient.weight}</p>
        <p style={detailItemStyle}><strong>Height:</strong> {patient.height}</p>
        <p style={detailItemStyle}><strong>Overall Medical History:</strong> {patient.medicalHistory || 'N/A'}</p>

        <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '15px' }}>
          <h3 style={{ fontSize: '1.2em', color: '#0056b3', marginBottom: '10px' }}>Appointments</h3>
          {patient && patient.appointments && patient.appointments.length > 0 ? (
            patient.appointments.slice().reverse().map((app, index, arr) => (
              <AppointmentCard
                key={app.id}
                appointment={app}
                appointmentNumber={arr.length - index}
              />
            ))
          ) : (
            <p>No appointments recorded for this patient.</p>
          )}
        </div>
        {/* The two extra divs that were here have been removed */}
      </MainContentWrapper>
    </PageFlexContainer>
  </MedicalPageLayout>
  );
};

export default PatientDetailPage;
