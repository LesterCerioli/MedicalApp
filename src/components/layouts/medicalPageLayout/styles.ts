import styled from 'styled-components';

export const LayoutContainer = styled.div`
  background-color: #4f98a0; /* Main page background from viewingMedicalRecords/styles.ts */
  min-height: 100vh;
  padding: 20px; /* Standard padding around the content */
  display: flex;
  flex-direction: column;
  align-items: center; /* Center content horizontally */

  @media (max-width: 768px) {
    padding: 10px;
  }
`;

export const ContentWrapper = styled.div`
  width: 100%;
  max-width: 1200px; /* Max width for the main content, similar to FormWrapper */
  background-color: transparent; /* Content itself can be transparent or have its own bg */
  /* Children of this will define their own backgrounds e.g. #ffa573 or #fff */
`;
