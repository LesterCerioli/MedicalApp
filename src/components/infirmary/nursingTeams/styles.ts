import styled from 'styled-components';

const breakpoints = {
  small: '576px',
  medium: '768px',
  large: '992px',
  xlarge: '1200px'
};

export const TeamsContainer = styled.div`
  padding: 20px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  max-width: 1200px;
  margin: 0 auto;

  @media (min-width: ${breakpoints.medium}) {
    padding: 30px;
  }
`;

export const TeamsHeader = styled.div`
  margin-bottom: 20px;
  
  h1 {
    font-size: 24px;
    margin-bottom: 8px;
    color: #333;
    
    @media (min-width: ${breakpoints.medium}) {
      font-size: 28px;
    }
  }
  
  p {
    color: #666;
    font-size: 16px;
    
    @media (min-width: ${breakpoints.medium}) {
      font-size: 18px;
    }
  }
`;

export const TeamsTabs = styled.div`
  display: flex;
  border-bottom: 1px solid #e0e0e0;
  margin-bottom: 20px;
`;

export const Tab = styled.button<{ active: boolean }>`
  padding: 10px 15px;
  background: none;
  border: none;
  border-bottom: 2px solid ${props => props.active ? '#2196F3' : 'transparent'};
  color: ${props => props.active ? '#2196F3' : '#666'};
  font-weight: ${props => props.active ? '600' : '400'};
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;

  &:hover {
    color: #2196F3;
  }

  @media (min-width: ${breakpoints.medium}) {
    padding: 12px 20px;
    font-size: 16px;
  }
`;

export const TeamCard = styled.div`
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  margin-bottom: 20px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
`;

export const TeamHeader = styled.div`
  display: flex;
  flex-direction: column;
  padding: 15px;
  background-color: #f9f9f9;
  border-bottom: 1px solid #e0e0e0;

  @media (min-width: ${breakpoints.medium}) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
  }
`;

export const TeamInfo = styled.div`
  margin-bottom: 10px;

  @media (min-width: ${breakpoints.medium}) {
    margin-bottom: 0;
  }

  h3 {
    font-size: 18px;
    margin-bottom: 5px;
    color: #333;

    @media (min-width: ${breakpoints.medium}) {
      font-size: 20px;
    }
  }

  p {
    font-size: 14px;
    color: #666;

    @media (min-width: ${breakpoints.medium}) {
      font-size: 15px;
    }
  }
`;

export const NurseList = styled.div`
  padding: 15px;

  @media (min-width: ${breakpoints.medium}) {
    padding: 20px;
  }
`;

export const NurseItem = styled.div`
  display: flex;
  flex-direction: column;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  @media (min-width: ${breakpoints.small}) {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

export const NurseDetails = styled.div`
  margin-bottom: 8px;

  @media (min-width: ${breakpoints.small}) {
    margin-bottom: 0;
  }
`;

export const NurseName = styled.span`
  display: block;
  font-weight: 500;
  font-size: 15px;
  color: #333;
  margin-bottom: 4px;

  @media (min-width: ${breakpoints.medium}) {
    font-size: 16px;
    display: inline;
    margin-right: 10px;
    margin-bottom: 0;
  }
`;

export const NurseRole = styled.span`
  font-size: 14px;
  color: #666;

  @media (min-width: ${breakpoints.medium}) {
    font-size: 15px;
  }
`;

export const NurseEmail = styled.div`
  font-size: 14px;
  color: #2196F3;
  word-break: break-all;

  @media (min-width: ${breakpoints.medium}) {
    font-size: 15px;
  }
`;

export const TeamActions = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;

  @media (min-width: ${breakpoints.medium}) {
    gap: 10px;
  }
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background-color: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #e0e0e0;
  }

  @media (min-width: ${breakpoints.medium}) {
    padding: 8px 14px;
  }
`;

export const AddTeamForm = styled.div`
  margin-top: 20px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #e0e0e0;

  h3 {
    margin-bottom: 15px;
    font-size: 18px;
    color: #333;
  }
`;

export const TeamFormInput = styled.input`
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  width: 100%;
  margin-bottom: 10px;

  @media (min-width: ${breakpoints.small}) {
    width: calc(50% - 5px);
    margin-right: 10px;

    &:nth-child(3n) {
      margin-right: 0;
    }
  }
`;

export const TeamFormButton = styled.button`
  padding: 10px 15px;
  background-color: #4CAF50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  margin-right: 10px;
  margin-bottom: 10px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #45a049;
  }

  &:last-child {
    background-color: #f44336;
    
    &:hover {
      background-color: #d32f2f;
    }
  }
`;

export const AddTeamButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 15px;
  background-color: #2196F3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 20px;
  width: 100%;
  font-size: 16px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #0b7dda;
  }

  @media (min-width: ${breakpoints.medium}) {
    width: auto;
    padding: 12px 20px;
  }
`;

export const AddNurseForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 15px;
  background-color: #f5f5f5;
  border-top: 1px solid #e0e0e0;

  @media (min-width: ${breakpoints.small}) {
    flex-direction: row;
    align-items: center;
  }
`;

export const NurseFormInput = styled.input`
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 100%;
  font-size: 14px;

  @media (min-width: ${breakpoints.small}) {
    flex: 1;
  }
`;

export const NurseFormButton = styled.button`
  padding: 10px 15px;
  background-color: #2196F3;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #0b7dda;
  }
`;

export const EmptyState = styled.div`
  padding: 40px 20px;
  text-align: center;
  color: #666;
  font-size: 16px;
  background-color: #fafafa;
  border-radius: 8px;
  margin: 20px 0;
`;

export const SectionTitle = styled.h2`
  font-size: 20px;
  margin-bottom: 15px;
  color: #333;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;

  @media (min-width: ${breakpoints.medium}) {
    font-size: 22px;
  }
`;