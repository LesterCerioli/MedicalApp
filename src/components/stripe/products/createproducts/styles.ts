import styled, { keyframes } from "styled-components";

export const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 20px;
  background-color: #7c0303;
  min-height: 100vh;
  border: 2px dashed rgba(255, 255, 255, 0.2);
  margin: 0;
`;

export const FormCard = styled.div`
  background-color: #5ba4ac; /* Tom de azul do modelo */
  width: 100%;
  max-width: 550px;
  border-radius: 12px;
  padding: 40px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
  color: white;
  position: relative;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

export const Title = styled.h2`
  font-size: 24px;
  text-align: center;
  margin-bottom: 30px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.5px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  display: block;
  color: #e0f2f1;
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #4f98a0;
  background: rgba(0, 0, 0, 0.15); /* Efeito de profundidade */
  color: white;
  font-size: 16px;
  margin-bottom: 25px;
  transition: all 0.2s ease-in-out;

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  &:focus {
    outline: none;
    background: rgba(0, 0, 0, 0.25);
    border-color: #ffffff;
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.2);
  }
`;

export const TextArea = styled.textarea`
  /* Importa todos os estilos do Input manualmente ou use a herança assim: */
  width: 100%;
  padding: 14px;
  border-radius: 8px;
  border: 1px solid #4f98a0;
  background: rgba(0, 0, 0, 0.15);
  color: white;
  font-size: 16px;
  margin-bottom: 25px;
  transition: all 0.2s ease-in-out;

  /* Estilos específicos do TextArea */
  min-height: 120px;
  resize: none;
  font-family: inherit;

  &:focus {
    outline: none;
    background: rgba(0, 0, 0, 0.25);
    border-color: #7c0303;
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.2);
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 15px;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
`;

export const SubmitButton = styled.button`
  background-color: #ff9800; /* Laranja vibrante */
  color: white;
  padding: 14px 45px;
  border-radius: 8px;
  border: 2px solid #ffb74d;
  cursor: pointer;
  font-weight: 700;
  font-size: 16px;
  text-transform: uppercase;
  transition: all 0.2s ease;

  &:hover {
    transform: scale(1.05);
    background-color: #f57c00;
    box-shadow: 0 4px 15px rgba(245, 124, 0, 0.4);
  }

  &:active {
    transform: scale(0.98);
  }
`;

export const CancelButton = styled.button`
  background: transparent;
  color: white;
  padding: 12px 30px;
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  cursor: pointer;
  font-weight: 600;
  font-size: 15px;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: white;
  }
`;