import styled from 'styled-components';

export const CardContainer = styled.div`
  background-color: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 15px;
  margin-bottom: 15px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
`;

export const CardHeader = styled.h4`
  font-size: 1.1em;
  color: #007bff;
  margin-top: 0;
  margin-bottom: 10px;
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 8px;

  @media (max-width: 480px) {
    font-size: 1em;
  }
`;

export const DetailItem = styled.p`
  font-size: 0.9em;
  word-break: break-word; // Added for safety
  margin: 5px 0;
  color: #555;
  strong {
    color: #333;
  }
`;

export const MedicationsList = styled.ul`
  list-style-type: none;
  padding-left: 0;
  margin-top: 10px;
  li {
    font-size: 0.85em;
    background-color: #f9f9f9;
    padding: 5px 8px;
    border-radius: 4px;
    margin-bottom: 5px;
    border: 1px solid #eee;
    word-break: break-word; // Added for safety
  }
`;

export const MedicationsTitle = styled.h5`
  font-size: 0.95em;
  margin-top: 15px;
  margin-bottom: 5px;
  color: #333;

  @media (max-width: 480px) {
    font-size: 0.9em;
  }
`;
