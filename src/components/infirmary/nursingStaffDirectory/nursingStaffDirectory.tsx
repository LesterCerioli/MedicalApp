'use client';

import { 
  StaffDirectoryContainer,
  DirectoryHeader,
  StaffList,
  StaffInfo,
  StaffDetails,
  StaffParagraph,
  NurseCardRed,
  AddStaffButton 
} from "./styles";
import { FiPlus } from "react-icons/fi";
import { useState, useEffect } from "react";
import AddStaffForm from "../addStaffForm/addStaffForm";


interface Nurse {
  id: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  license?: string;
  department?: string;
}

const NursingStaffDirectory: React.FC = () => {
  const [nurses, setNurses] = useState<Nurse[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showGrid, setShowGrid] = useState(false); // Novo estado para controlar a exibição da grid

  useEffect(() => {
    const loadNurses = async () => {
      try {
        const response = await fetch('/api/nurses');
        const data = await response.json();
        setNurses(data);
      } catch (error) {
        console.error("Erro ao carregar enfermeiros:", error);
      } finally {
        setLoading(false);
      }
    };
    loadNurses();
  }, []);

  const handleAddStaff = async (newNurse: Omit<Nurse, 'id'>) => {
    try {
      const response = await fetch('/api/nurses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newNurse)
      });
      const addedNurse = await response.json();
      setNurses([...nurses, addedNurse]);
      setShowForm(false);
    } catch (error) {
      console.error("Erro ao adicionar enfermeiro:", error);
    }
  };

  if (loading) return <StaffDirectoryContainer>Carregando...</StaffDirectoryContainer>;

  return (
    <StaffDirectoryContainer>
      <DirectoryHeader>
        <h1>Nursing Staff Directory</h1>
        <p>All registered nurses in the system</p>
      </DirectoryHeader>

      <StaffList>
        {nurses.map((nurse) => (
          <NurseCardRed key={nurse.id}>
            <StaffInfo>
              <StaffDetails>
                <h3>{nurse.name}</h3>
                <StaffParagraph>{nurse.email}</StaffParagraph>
                <StaffParagraph>{nurse.role}</StaffParagraph>
                {nurse.phone && <StaffParagraph>{nurse.phone}</StaffParagraph>}
                {nurse.department && <StaffParagraph>Department: {nurse.department}</StaffParagraph>}
                {nurse.license && <StaffParagraph>License: {nurse.license}</StaffParagraph>}
              </StaffDetails>
            </StaffInfo>
          </NurseCardRed>
        ))}
      </StaffList>

      <AddStaffButton onClick={() => setShowForm(true)}>
        <FiPlus size={16} />
        Add New Staff Member
      </AddStaffButton>

      
      <AddStaffButton 
        onClick={() => setShowGrid(!showGrid)}
        style={{ marginTop: '10px', backgroundColor: showGrid ? '#2ecc71' : '#3498db' }}
      >
        {showGrid ? 'Hide Grid View' : 'Show Grid View'}
      </AddStaffButton>

      

      {showForm && (
        <AddStaffForm 
          onSave={handleAddStaff} 
          onCancel={() => setShowForm(false)}
        />
      )}
    </StaffDirectoryContainer>
  );
};

export default NursingStaffDirectory;