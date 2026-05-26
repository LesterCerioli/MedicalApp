'use client';

import { StaffLabel, StaffParagraph } from "../nursingStaffDirectory/styles";
import { GridBody, GridCell, GridContainer, GridHeader, GridHeaderCell, GridRow } from "./styles";

interface Nurse {
  id: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  license?: string;
  department?: string;
}

interface StaffGridProps {
  nurses: Nurse[];
}

const StaffGrid: React.FC<StaffGridProps> = ({ nurses }) => {
  return (
    <GridContainer>
      <GridHeader>
        <GridHeaderCell>Full Name</GridHeaderCell>
        <GridHeaderCell>Email</GridHeaderCell>
        <GridHeaderCell>Role</GridHeaderCell>
        <GridHeaderCell>Department</GridHeaderCell>
        <GridHeaderCell>Phone</GridHeaderCell>
        <GridHeaderCell>License Number</GridHeaderCell>
      </GridHeader>
      <GridBody>
        {nurses.map((nurse) => (
          <GridRow key={nurse.id}>
            <GridCell>{nurse.name}</GridCell>
            <GridCell><StaffParagraph>{nurse.email}</StaffParagraph></GridCell>
            <GridCell><StaffLabel>{nurse.role}</StaffLabel></GridCell>
            <GridCell>{nurse.department || '-'}</GridCell>
            <GridCell>{nurse.phone || '-'}</GridCell>
            <GridCell>{nurse.license || '-'}</GridCell>
          </GridRow>
        ))}
      </GridBody>
    </GridContainer>
  );
};
