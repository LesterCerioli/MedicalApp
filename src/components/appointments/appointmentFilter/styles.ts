import styled from "styled-components";

export const FilterContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  max-width: 1200px;
  margin: 0 auto;
`;

export const FilterHeader = styled.div`
  margin-bottom: 20px;
  
  h2 {
    color: #333;
    font-size: 24px;
    font-weight: 600;
    margin: 0;
  }
`;

export const FilterControls = styled.div`
  display: flex;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-width: 200px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #555;
`;

export const Input = styled.input`
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 0.2s ease;
  
  &:focus {
    outline: none;
    border-color: #4a90d9;
  }
  
  &::placeholder {
    color: #aaa;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 12px;
`;

export const ConfirmButton = styled.button`
  padding: 12px 24px;
  background-color: #4a90d9;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: #357abd;
  }
  
  &:active {
    transform: translateY(1px);
  }
  
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

export const CancelButton = styled.button`
  padding: 12px 24px;
  background-color: #f5f5f5;
  color: #666;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #e0e0e0;
    color: #333;
  }
  
  &:active {
    transform: translateY(1px);
  }
`;

export const ResultsContainer = styled.div`
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e0e0e0;
`;

export const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 8px;
  
  h3 {
    color: #333;
    font-size: 18px;
    font-weight: 600;
    margin: 0;
  }
`;

export const FilterInfo = styled.span`
  font-size: 14px;
  color: #666;
  background: #f0f0f0;
  padding: 4px 12px;
  border-radius: 20px;
`;

export const AppointmentsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const AppointmentCard = styled.div`
  background: #f8f9fa;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  transition: box-shadow 0.2s ease;
  
  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
`;

export const AppointmentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
  gap: 8px;
`;

export const PatientName = styled.h4`
  color: #333;
  font-size: 16px;
  font-weight: 600;
  margin: 0;
`;

export const AppointmentDate = styled.span`
  font-size: 14px;
  color: #666;
  background: #e3f2fd;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 500;
`;

export const AppointmentDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 8px;
`;

export const DetailRow = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

export const DetailLabel = styled.span`
  font-size: 14px;
  color: #888;
  font-weight: 500;
`;

export const DetailValue = styled.span`
  font-size: 14px;
  color: #333;
`;

export const ErrorText = styled.span`
  color: #e74c3c;
  font-size: 12px;
  margin-top: 4px;
`;

export const DisabledInput = styled.input`
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  background-color: #f5f5f5;
  color: #666;
  cursor: not-allowed;
`;

// Novos estilos para a tabela
export const TableContainer = styled.div`
  overflow-x: auto;
  margin-top: 1rem;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
`;

export const TableHead = styled.thead`
  background-color: #f5f5f5;
  
  th {
    padding: 12px;
    text-align: left;
    font-weight: 600;
    color: #333;
    border-bottom: 2px solid #e0e0e0;
  }
`;

export const TableBody = styled.tbody`
  tr {
    border-bottom: 1px solid #e0e0e0;
    transition: background-color 0.2s;
    
    &:hover {
      background-color: #f9f9f9;
    }
  }
  
  td {
    padding: 12px;
    color: #555;
  }
`;

export const StatusBadge = styled.span<{ status: string }>`
  display: inline-block;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  
  ${({ status }) => {
    switch (status.toLowerCase()) {
      case 'scheduled':
        return `
          background-color: #e3f2fd;
          color: #1976d2;
        `;
      case 'completed':
        return `
          background-color: #e8f5e8;
          color: #2e7d32;
        `;
      case 'cancelled':
        return `
          background-color: #ffebee;
          color: #c62828;
        `;
      default:
        return `
          background-color: #f5f5f5;
          color: #666;
        `;
    }
  }}
`;