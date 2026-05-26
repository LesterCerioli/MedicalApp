import styled from "styled-components";

interface CollapsibleProps {
  $collapsed: boolean;
}

export const DashboardLayout = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #f5f7fa;
  position: relative;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Sidebar = styled.div<CollapsibleProps>`
  width: ${({ $collapsed }) => ($collapsed ? '80px' : '250px')};
  background-color: #2c3e50;
  color: white;
  padding-top: 20px;
  height: 100vh;
  position: fixed;
  transition: all 0.3s ease;
  z-index: 100;
  left: 0;

  @media (max-width: 768px) {
    width: 100%;
    height: auto;
    position: relative;
    padding: 15px;
    display: ${({ $collapsed }) => ($collapsed ? 'none' : 'block')};
  }
`;

export const MainContent = styled.div<CollapsibleProps>`
  flex: 1;
  padding: 30px;
  margin-left: ${({ $collapsed }) => ($collapsed ? '80px' : '250px')};
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    margin-left: 0;
    padding: 20px;
  }
`;

export const LogoContainer = styled.div<CollapsibleProps>`
  padding: 0 15px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 20px;
  text-align: center;
  
  h2 {
    margin: 0;
    color: white;
    font-size: ${({ $collapsed }) => ($collapsed ? '1.5rem' : '1.8rem')};
  }
  
  p {
    margin: 5px 0 0;
    font-size: 0.9rem;
    opacity: 0.8;
    display: ${({ $collapsed }) => ($collapsed ? 'none' : 'block')};
  }
`;

export const NavMenu = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;

  @media (max-width: 768px) {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }
`;

export const NavItem = styled.li<CollapsibleProps>`
  padding: 14px 20px;
  margin: 5px 10px;
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 4px;
  display: flex;
  align-items: center;
  color: white;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
  
  svg {
    margin-right: ${({ $collapsed }) => ($collapsed ? '0' : '12px')};
    min-width: 24px;
  }

  @media (max-width: 768px) {
    padding: 10px 15px;
    margin: 5px;
  }
`;

export const UserInfo = styled.div<CollapsibleProps>`
  padding: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
  
  p {
    margin: 0 0 10px 0;
    font-size: 0.9rem;
    display: ${({ $collapsed }) => ($collapsed ? 'none' : 'block')};
  }
`;

export const ToggleButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  width: 100%;
  transition: all 0.3s;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

export const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin: 25px 0;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ActionsSection = styled.section`
  margin: 30px 0;
`;

export const ActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 15px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const ActivitiesSection = styled.section`
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin-top: 30px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
`;

export const TabContent = styled.div`
  border: 2px dashed #4f98a0;
  padding: 30px;
  text-align: center;
  border-radius: 8px;
  margin-top: 20px;
`;
export const SearchSection = styled.section`
  background: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.06);
  margin-top: 30px;

  h2 {
    margin-bottom: 20px;
    font-size: 1.5rem;
    color: #2c3e50;
  }
`;

export const SearchGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;

  label {
    margin-bottom: 8px;
    font-weight: 600;
    color: #34495e;
  }

  input {
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 1rem;
    transition: border-color 0.3s ease;

    &:focus {
      outline: none;
      border-color: #4f98a0;
    }
  }
`;

export const SearchButton = styled.button`
  margin-top: 25px;
  padding: 12px 20px;
  background-color: #4f98a0;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #3c7c88;
  }
`;
