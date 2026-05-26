"use client";
import React from 'react';
import NurseDashboard from '@/components/infirmary/nurseDashboard/nurseDashboard';
import { PageWrapper } from './styles';

const InfirmaryPage: React.FC = () => {
  return (
    <PageWrapper>
      {/* You can add a page title or other elements here if needed */}
      <NurseDashboard />
    </PageWrapper>
  );
};

export default InfirmaryPage;
