
import styled, { keyframes } from "styled-components";


const shake = keyframes`
  0% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(5px); }
  75% { transform: translateX(-5px); }
  100% { transform: translateX(0); }
`;

export const Card = styled.div<{ isShaking: boolean }>`
  background-color: orange;
  color: white;
  border: 2px solid yellow;
  border-radius: 8px;
  padding: 20px;
  font-weight: bold;
  font-size: 18px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  max-width: 300px;
  margin: 10px auto;
  cursor: pointer;

  animation: ${({ isShaking }) => (isShaking ? shake : "none")} 0.5s ease;
`;
