import styled from 'styled-components';

export const StaffDirectoryContainer = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

export const DirectoryHeader = styled.div`
  margin-bottom: 24px;
  
  h1 {
    color: #2c3e50;
    margin: 0 0 8px 0;
    font-size: 24px;
  }
  
  p {
    color: #7f8c8d;
    margin: 0;
    font-size: 14px;
  }
`;

export const StaffList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const StaffCard = styled.li`
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
`;

export const StaffInfo = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const StaffDetails = styled.div`
  h3 {
    margin: 0 0 4px 0;
    color: #2c3e50;
    font-size: 16px;
  }
`;


export const StaffParagraph = styled.p`
  margin: 0 0 4px 0;
  color: red;
  font-weight: bold;
  font-size: 14px;
  background-color: #3498db20; /* Azul com 20% de opacidade */
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
`;

export const StaffContact = styled.div`
  text-align: right;
  
  p {
    margin: 0 0 4px 0;
    color: #34495e;
    font-size: 14px;
  }
`;

export const AddStaffButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #3498db;
  color: white;
  border: none;
  padding: 10px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  margin-top: 16px;
`;

export const StaffDivider = styled.div`
  height: 1px;
  background: #e0e0e0;
  margin: 12px 0;
`;

export const StaffLabel = styled.span`
  font-weight: 600;
  color: #34495e;
`;
export const NurseCardRed = styled(StaffCard)` // Herda de StaffCard e adiciona modificações
  background-color: red;
  color: white;
  
  h3, p {
    color: white;
    font-weight: bold;
  }

  ${StaffContact} p {
    color: white; // Garante que o texto do contato também fique branco
  }
`;
export const SubmitButton = styled.button`
  
  &:disabled {
    background-color: #95a5a6;
    cursor: not-allowed;
  }
`;