"use client";
import React from "react";
// import * as S from "./styles"; // S.Container might be removed or its styles changed
import CreateViewingRecords from "@/components/medicalRecords/viewingMedicalRecords/createViewingRecords";
import MedicalPageLayout from "@/components/layouts/medicalPageLayout/MedicalPageLayout"; // New import

const ViewingMedicalRecordsPage: React.FC = () => { // Renamed component for clarity
  return (
    <MedicalPageLayout>
      {/* The S.Container from ./styles was removed.
          CreateViewingRecords will now be the direct child of MedicalPageLayout's ContentWrapper.
          The S.Container within CreateViewingRecords might need its margin adjusted later if it conflicts.
      */}
      <CreateViewingRecords />
    </MedicalPageLayout>
  );
};
export default ViewingMedicalRecordsPage;