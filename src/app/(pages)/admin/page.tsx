"use client";
import React from 'react';
import AdminDashboard from "@/components/admin/adminDashboard/adminDashboard";
import { PageWrapper } from "./styles";


const AdminPage: React.FC = () => {
  return (
    <PageWrapper>
      
      <AdminDashboard />
    </PageWrapper>
  );
};

export default AdminPage;
