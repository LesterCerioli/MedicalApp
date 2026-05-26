import styled from "styled-components";

interface CardContainerProps {
  isFormVisible?: boolean;
}
interface PlanOptionProps {
  active: boolean;
  clickable?: boolean;
}
interface PlanToggleWrapperProps {
  clickable?: boolean;
}

export const CardContainer = styled.div<CardContainerProps>`
  margin-top: 20px;
  max-width: 500px;
`;

export const ToggleButton = styled.button`
  text-transform: uppercase;
  padding: 12px 25px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-weight: 700;
  letter-spacing: 0.071em;
  font-size: 14px;
  transition: all 0.2s ease-in-out;
  background-color: #4f98a0;
  color: white;

  &:hover {
    transform: scale(1.05);
    background-color: #3d7a80;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  margin-top: 20px;
  gap: 1.5rem;
  padding: 1.5rem;
  background-color: #FFA500;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Label = styled.label`
  font-weight: 600;
  font-size: 0.875rem;
  color: #FFF;
`;

export const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid #FFF;
  border-radius: 4px;
  font-size: 1rem;
  transition: all 0.15s ease-in-out;
  background-color: rgba(255, 255, 255, 0.9);

  &:focus {
    outline: none;
    border-color: #FFF;
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.5);
    background-color: #FFF;
  }

  &::placeholder {
    color: #666;
    opacity: 0.7;
  }

  &[data-masked="true"] {
    font-family: monospace;
    letter-spacing: 1px;
  }

  &[name="cardNumber"] {
    letter-spacing: 2px;
  }

  &[name="cvv"] {
    letter-spacing: 5px;
    width: 80px;
  }
`;

export const Select = styled.select`
  padding: 0.75rem;
  border: 1px solid #FFF;
  border-radius: 4px;
  font-size: 1rem;
  transition: all 0.15s ease-in-out;
  background-color: rgba(255, 255, 255, 0.9);
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;

  &:focus {
    outline: none;
    border-color: #FFF;
    box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.5);
    background-color: #FFF;
  }

  option {
    padding: 0.5rem;
    background-color: white;
    color: #333;
  }

  option:disabled {
    color: #999;
  }
`;

export const SubmitButton = styled.button`
  text-transform: uppercase;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.875rem;
  background-color: #4f98a0;
  color: white;
  margin-top: 0.5rem;
  align-self: flex-start;
  transition: all 0.2s ease-in-out;

  &:hover {
    transform: scale(1.05);
    background-color: #3d7a80;
  }
`;

export const CancelButton = styled.button`
  text-transform: uppercase;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-weight: 700;
  font-size: 0.875rem;
  background-color: #FF5252;
  color: white;
  margin-top: 0.5rem;
  align-self: flex-start;
  transition: all 0.2s ease-in-out;

  &:hover {
    transform: scale(1.05);
    background-color: #E04040;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
`;

export const ErrorText = styled.span`
  color: #FFEB3B;
  font-size: 0.75rem;
  margin-top: 0.25rem;
  font-weight: 500;
`;
export const InputWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const ToggleVisibilityButton = styled.button`
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: #4f98a0;
  font-weight: bold;
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 3px;
  transition: all 0.2s ease;

  &:hover {
    background-color: rgba(79, 152, 160, 0.1);
  }
`;
export const PlanToggleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
`;

export const PlanToggleWrapper = styled.div<PlanToggleWrapperProps>`
  position: relative;
  display: inline-block;
  width: 60px;
  height: 34px;
  cursor: ${({ clickable }) => (clickable ? 'pointer' : 'default')};
`;

export const PlanToggleInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background-color: #4f98a0;
  }

  &:checked + span:before {
    transform: translateX(26px);
  }
`;

export const PlanToggleSlider = styled.span`
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  transition: .4s;
  border-radius: 34px;

  &:before {
    position: absolute;
    content: "";
    height: 26px;
    width: 26px;
    left: 4px;
    bottom: 4px;
    background-color: white;
    transition: .4s;
    border-radius: 50%;
  }

  ${PlanToggleInput}:checked + & {
    background-color: #4f98a0;
  }

  ${PlanToggleInput}:checked + &:before {
    transform: translateX(26px);
  }
`;

export const PlanOption = styled.div<PlanOptionProps>`
  font-weight: ${({ active }) => (active ? 'bold' : 'normal')};
  color: ${({ active }) => (active ? '#FFF' : '#DDD')};
  font-size: 1rem;
  cursor: ${({ clickable }) => (clickable ? 'pointer' : 'default')};
  transition: all 0.2s ease;

  &:hover {
    ${({ clickable }) => clickable && 'opacity: 0.8;'}
  }
`;
export const PaymentValueDisplay = styled.div`
  margin-top: 8px;
  font-size: 14px;
  font-weight: bold;
  color: #333;
  text-align: center;
  background-color: rgba(255, 255, 255, 0.8);
  padding: 4px;
  border-radius: 4px;
`;