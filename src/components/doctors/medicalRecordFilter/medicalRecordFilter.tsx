"use client";
import { useState } from 'react';
import * as S from './styles';
import AddNewMedicalRecordButton from '@/components/medicalRecords/addNewMedicalRecordButton/addNewMedicalRecordButton';
import CreateMedicalRecordForm from '@/components/medicalRecords/createmedicalRecordForm/medicalRecordForm';


const MedicalRecordFilter: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [cpfOrSsn, setCpfOrSsn] = useState('');
  const [recordNumber, setRecordNumber] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleSearch = () => {
    console.log('🔎 Buscando por:', { name, cpfOrSsn, recordNumber });
  };

  const handleNewMedicalRecord = () => {
    setIsCreating(true);
    console.log('➕ Renderizando formulário de novo prontuário');
    
    setTimeout(() => {
      setShowForm(true);
      setIsCreating(false);
    }, 100);
  };

  // SE showForm for true, renderiza APENAS o formulário SEM a prop onCancel
  if (showForm) {
    return <CreateMedicalRecordForm />;
  }

  // SE showForm for false, renderiza APENAS a busca
  return (
    <S.DashboardLayout>
      <S.SearchSection>
        <AddNewMedicalRecordButton
          onClick={handleNewMedicalRecord}
          isLoading={isCreating}
        />
        
        <h2>Seek Medical Records</h2>
        <S.SearchGrid>
          <S.InputGroup>
            <label>Patient Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: William Addams"
            />
          </S.InputGroup>
          <S.InputGroup>
            <label>SSN</label>
            <input
              type="text"
              value={cpfOrSsn}
              onChange={(e) => setCpfOrSsn(e.target.value)}
              placeholder="Ex: 123.456.789-00 ou 987-65-4321"
            />
          </S.InputGroup>
          <S.InputGroup>
            <label>Medical Record Number:</label>
            <input
              type="text"
              value={recordNumber}
              onChange={(e) => setRecordNumber(e.target.value)}
              placeholder="Ex: PR-203845"
            />
          </S.InputGroup>
        </S.SearchGrid>
        <S.SearchButton onClick={handleSearch}>Search</S.SearchButton>
      </S.SearchSection>
    </S.DashboardLayout>
  );
};

export default MedicalRecordFilter;