import styled from 'styled-components';

export const ScheduleContainer = styled.div`
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  max-width: 1200px;
  margin: 0 auto;
`;

export const ScheduleHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
`;

export const ScheduleTitle = styled.h1`
  color: #2c3e50;
  margin: 0;
  font-size: 24px;
`;

export const ScheduleActions = styled.div`
  display: flex;
  gap: 10px;
`;

export const ScheduleTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

export const TableHeader = styled.th`
  background-color: #3498db;
  color: white;
  padding: 12px 15px;
  text-align: left;
  font-weight: 500;
`;

export const TableRow = styled.tr`
  &:nth-child(even) {
    background-color: #f8f9fa;
  }
  &:hover {
    background-color: #e9f7fe;
  }
`;

export const TableCell = styled.td`
  padding: 12px 15px;
  border-bottom: 1px solid #e0e0e0;
`;

export const ActionButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #3498db;
  font-size: 14px;
  transition: color 0.2s;

  &:hover {
    color: #2980b9;
  }
`;

export const AddButton = styled(ActionButton)`
  background-color: #3498db;
  color: white;
  padding: 8px 15px;
  border-radius: 4px;
  font-weight: 500;

  &:hover {
    background-color: #2980b9;
    color: white;
  }
`;

export const EditButton = styled(ActionButton)`
  color: #f39c12;
  margin-right: 10px;

  &:hover {
    color: #e67e22;
  }
`;

export const DeleteButton = styled(ActionButton)`
  color: #e74c3c;

  &:hover {
    color: #c0392b;
  }
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 40px;
  color: #7f8c8d;
  font-size: 16px;
  background-color: #f8f9fa;
  border-radius: 4px;
  margin-top: 20px;
`;

export const ScheduleForm = styled.div`
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 6px;
  margin: 20px 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
  align-items: end;
`;

export const FormInput = styled.input`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 100%;

  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

export const FormSelect = styled.select`
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 100%;
  background-color: white;

  &:focus {
    outline: none;
    border-color: #3498db;
    box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
  }
`;

export const FormButtonGroup = styled.div`
  display: flex;
  gap: 10px;
  grid-column: 1 / -1;
  justify-content: flex-end;
`;

export const FormButton = styled.button<{ primary?: boolean }>`
  padding: 10px 15px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  background-color: ${props => props.primary ? '#3498db' : '#e0e0e0'};
  color: ${props => props.primary ? 'white' : '#333'};
  transition: background-color 0.2s;

  &:hover {
    background-color: ${props => props.primary ? '#2980b9' : '#d0d0d0'};
  }
`;