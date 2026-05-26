import styled from 'styled-components';

export const SidebarContainer = styled.div`
  width: 300px; // ajuste conforme necessário
  padding: 1rem;
  background: #fff;
  border-right: 1px solid #e0e0e0;
`;

export const SummarySection = styled.section`
  margin-top: 2rem; // espaçamento do topo (ajuste conforme o header)
  padding: 1.5rem;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

  h3 {
    margin-bottom: 1rem;
    color: #333;
    font-size: 1.2rem;
    border-bottom: 1px solid #e0e0e0;
    padding-bottom: 0.5rem;
  }

  p {
    margin: 0.5rem 0;
    color: #555;
  }

  strong {
    color: #333;
  }
`;

export const AddAppointmentButton = styled.button`
  margin-top: 1.5rem;
  padding: 0.75rem 1rem;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  width: 100%;
  font-weight: 500;

  &:hover {
    background: #0056b3;
  }
`;