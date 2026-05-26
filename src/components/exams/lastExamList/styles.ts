import styled from 'styled-components';

export const Container = styled.div`
  background-color: #4f98a0;
  padding: 60px 20px 40px;
  min-height: 100vh;
  color: white;
  font-family: sans-serif;

  h1, h2 {
    margin-bottom: 24px;
  }

  button {
    text-transform: uppercase;
    padding: 12px 25px;
    border-radius: 4px;
    border: none;
    cursor: pointer;
    font-weight: 700;
    letter-spacing: 0.071em;
    font-size: 14px;
    background-color: #2c5f63;
    color: white;
    transition: all ease-in-out 0.2s;

    &:hover {
      transform: scale(1.1);
      background-color: #3a7a80;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }
  }
`;

export const FormGroup = styled.div`
  margin-bottom: 20px;

  label {
    display: block;
    margin-bottom: 8px;
    font-weight: 600;
  }

  input,
  textarea {
    width: 100%;
    max-width: 500px;
    padding: 10px;
    border-radius: 4px;
    border: 1px solid #ccc;
    font-size: 16px;
  }
`;

export const SuccessMessage = styled.div`
  background: #2e7d32;
  color: white;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
`;

export const ErrorMessage = styled.div`
  background: #c62828;
  color: white;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
`;

export const ListSection = styled.section`
  margin-top: 60px;
`;

export const ExamList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ExamItem = styled.div`
  background: rgba(255, 255, 255, 0.15);
  padding: 16px;
  border-radius: 8px;
  font-size: 15px;
  line-height: 1.5;
`;

export const StatusBadge = styled.span<{ status: string }>`
  font-weight: bold;
  color: ${(p) =>
    p.status === 'pending'
      ? '#ffeb3b'
      : p.status === 'completed'
      ? '#4caf50'
      : '#f44336'};
`;