"use client";
import React from 'react';

import { PageWrapper } from "./styles";
import PatientDashboard from '@/components/patients/patientDashboard/patientDashboard';


const PatientPage: React.FC = () => {
  return (
    <PageWrapper>
      
      <PatientDashboard />
    </PageWrapper>
  );
};

export default PatientPage;
