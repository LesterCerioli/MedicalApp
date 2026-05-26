import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-direction: column;
  background-color: #f5f7fa;
  width: 100%;
  min-height: 100vh;
  padding: 2rem;
  box-sizing: border-box;

  h1 {
    color: #2c3e50;
    font-size: 2rem;
    margin-bottom: 1.5rem;
    text-align: left;
    font-weight: bold;
    width: 100%;
  }
`;

export const Form = styled.form`
  width: 100%;
  max-width: 1000px;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

export const FieldGroup = styled.div`
  flex: 1 1 calc(50% - 0.5rem);
  display: flex;
  flex-direction: column;
  min-width: 250px;

  label {
    font-weight: 600;
    color: #34495e;
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
  }

  input,
  textarea,
  select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 1rem;
    font-family: inherit;
    box-sizing: border-box;
    background-color: #f8f9fa;
  }

  textarea {
    resize: vertical;
    min-height: 100px;
  }

  input:focus,
  textarea:focus,
  select:focus {
    outline: none;
    border-color: #4f98a0;
    box-shadow: 0 0 0 2px rgba(79, 152, 160, 0.2);
  }

  &[data-fullwidth="true"] {
    flex: 1 1 100%;
  }

  input[readonly] {
    background-color: #e9ecef;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    flex: 1 1 100%;
  }
`;

export const Button = styled.button`
  padding: 12px 24px;
  background: #4f98a0;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;
  transition: all 0.2s ease-in-out;

  &:hover {
    background-color: #3e7a84;
  }

  &:disabled {
    background-color: #6c757d;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  width: 100%;
  justify-content: flex-end;
  margin-top: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const FormSection = styled.div`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #eee;

  &:last-child {
    border-bottom: none;
  }
`;

