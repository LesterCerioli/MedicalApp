"use client";
import React from 'react';
import * as S from './styles';

export interface MedicationRow {
  id: string;
  medicationName: string;
  dosage: string;
  schedule: string;
  periodicity: string;
}

interface MedicationTableProps {
  medications: MedicationRow[];
  setMedications: (medications: MedicationRow[]) => void;
}

const MedicationTable: React.FC<MedicationTableProps> = ({ medications, setMedications }) => {
  const handleMedicationChange = (index: number, field: keyof MedicationRow, value: string) => {
    const updatedMedications = medications.map((med, i) =>
      i === index ? { ...med, [field]: value } : med
    );
    setMedications(updatedMedications);
  };

  const addMedicationRow = () => {
    const newMedication: MedicationRow = {
      id: Date.now().toString(), // Simple unique ID
      medicationName: '',
      dosage: '',
      schedule: '',
      periodicity: '',
    };
    setMedications([...medications, newMedication]);
  };

  const removeMedicationRow = (idToRemove: string) => {
    setMedications(medications.filter(med => med.id !== idToRemove));
  };

  return (
    <S.TableContainer>
      {/* The heading will be added in AppointmentForm.tsx */}
      <S.TableResponsiveWrapper>
        <S.StyledTable>
          <thead>
            <tr>
              <th>Medication Name</th>
            <th>Dosage</th>
            <th>Schedule</th>
            <th>Periodicity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {medications.map((medication, index) => (
            <tr key={medication.id}>
              <td>
                <input
                  type="text"
                  value={medication.medicationName}
                  onChange={(e) => handleMedicationChange(index, 'medicationName', e.target.value)}
                />
              </td>
              <td>
                <input
                  type="text"
                  value={medication.dosage}
                  onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                />
              </td>
              <td>
                <input
                  type="text"
                  value={medication.schedule}
                  onChange={(e) => handleMedicationChange(index, 'schedule', e.target.value)}
                />
              </td>
              <td>
                <input
                  type="text"
                  value={medication.periodicity}
                  onChange={(e) => handleMedicationChange(index, 'periodicity', e.target.value)}
                />
              </td>
              <td>
                <S.ActionButton
                  type="button" // Important to prevent form submission if table is inside a form
                  className="remove"
                  onClick={() => removeMedicationRow(medication.id)}
                >
                  Remove
                </S.ActionButton>
              </td>
            </tr>
          ))}
        </tbody>
        </S.StyledTable>
      </S.TableResponsiveWrapper>
      <S.AddButton type="button" onClick={addMedicationRow}>
        Add Medication
      </S.AddButton>
    </S.TableContainer>
  );
};

export default MedicationTable;
