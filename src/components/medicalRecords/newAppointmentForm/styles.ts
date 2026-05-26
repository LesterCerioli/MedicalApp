import styled from 'styled-components';

export const FormContainer = styled.div`
  padding: 15px;
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-top: 15px; // Space from the button or summary

  h3 {
    font-size: 1.2em;
    color: #333;
    margin-bottom: 15px;
    border-bottom: 1px solid #eee;
    padding-bottom: 10px;
    @media (max-width: 480px) {
      font-size: 1.1em;
    }
  }

  h4 { // For "Medications"
    font-size: 1em; // Was 1.1em in plan, but 1em is current. Let's adjust from 1em.
    color: #444;
    margin-top: 20px;
    margin-bottom: 10px;
    @media (max-width: 480px) {
      font-size: 0.95em; // Slightly smaller than h3
    }
  }
`;

export const FormGroup = styled.div`
  margin-bottom: 15px;
  label {
    display: block;
    margin-bottom: 5px;
    font-weight: 600;
    font-size: 0.9em;
    color: #333;
  }
  input[type="date"],
  input[type="time"],
  textarea {
    width: 100%;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 0.9em;
    box-sizing: border-box;
  }
  textarea {
    min-height: 70px;
    resize: vertical;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 20px;
`;

export const ActionButton = styled.button<{ primary?: boolean }>`
  padding: 8px 12px;
  border-radius: 4px;
  border: 1px solid transparent;
  cursor: pointer;
  font-size: 0.9em;
  font-weight: 600;
  transition: background-color 0.2s, border-color 0.2s;

  background-color: ${props => (props.primary ? '#007bff' : '#6c757d')};
  color: white;
  border-color: ${props => (props.primary ? '#007bff' : '#6c757d')};

  &:hover {
    background-color: ${props => (props.primary ? '#0056b3' : '#545b62')};
    border-color: ${props => (props.primary ? '#0056b3' : '#545b62')};
  }

  @media (max-width: 480px) {
    padding: 10px 12px; // Slightly more vertical padding
    font-size: 1em; // Slightly larger font
  }
`;
