"use client";

import { ButtonHTMLAttributes } from 'react';
import * as S from './styles';

interface AddNewMedicalRecordButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

const AddNewMedicalRecordButton: React.FC<AddNewMedicalRecordButtonProps> = ({ 
  isLoading = false, 
  onClick,
  disabled,
  ...props 
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isLoading && !disabled && onClick) {
      onClick(e);
    }
  };

  return (
    <S.NewMedicalRecordButton
      onClick={handleClick}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <span>Creating...</span>
          
        </>
      ) : (
        <>
          <span>+</span>
          <span>New Medical Record</span>
        </>
      )}
    </S.NewMedicalRecordButton>
  );
};

export default AddNewMedicalRecordButton;