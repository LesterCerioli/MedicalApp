import React from 'react';
import * as S from './styles';

interface MedicalPageLayoutProps {
  children: React.ReactNode;
}

const MedicalPageLayout: React.FC<MedicalPageLayoutProps> = ({ children }) => {
  return (
    <S.LayoutContainer>
      <S.ContentWrapper>
        {children}
      </S.ContentWrapper>
    </S.LayoutContainer>
  );
};

export default MedicalPageLayout;
