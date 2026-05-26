import styled from "styled-components";

interface CollapsibleProps {
  $collapsed: boolean;
}

interface NavItemProps extends CollapsibleProps {
  $active: boolean;
}


export const DashboardLayout = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: rgb(200, 56, 16);
  width: 100vw; /* Ocupa toda a largura da viewport */
  overflow-x: hidden; /* Previne scroll horizontal */
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;


export const Sidebar = styled.div<CollapsibleProps>`
  width: ${({ $collapsed }) => ($collapsed ? '70px' : '260px')};
  min-width: ${({ $collapsed }) => ($collapsed ? '70px' : '260px')};
  background-color: #2c3e50;
  color: white;
  padding: 20px 0;
  min-height: 100vh;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  flex-shrink: 0; /* 🔑 NÃO deixa o sidebar ser comprimido pelo flex */
  
  @media (max-width: 768px) {
    width: 100%;
    min-width: auto;
    min-height: auto;
    max-height: ${({ $collapsed }) => ($collapsed ? '60px' : '400px')};
    padding: 15px;
    transition: max-height 0.3s ease;
    overflow: hidden;
    flex-shrink: 1; /* No mobile pode encolher */
  }
`;


export const MainContent = styled.div<CollapsibleProps>`
  flex: 1; /* 🔑 Ocupa TODO o espaço restante */
  min-width: 0; /* 🔑 Permite que o conteúdo encolha abaixo do tamanho natural */
  padding: 30px;
  transition: all 0.3s ease;
  overflow-x: hidden; /* Previne scroll horizontal indesejado */
  
  h1 {
    color: white;
    margin-top: 0;
  }

  @media (max-width: 768px) {
    padding: 20px;
    width: 100%;
  }
`;


export const LogoContainer = styled.div<CollapsibleProps>`
  padding: 0 15px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 20px;
  text-align: center;
  transition: all 0.3s ease;
  
  h2 {
    margin: 0;
    color: white;
    font-size: ${({ $collapsed }) => ($collapsed ? '0' : '1.8rem')};
    opacity: ${({ $collapsed }) => ($collapsed ? '0' : '1')};
    transition: all 0.2s ease;
    white-space: nowrap;
    
    &::before {
      content: "🏥";
      font-size: 1.5rem;
      opacity: ${({ $collapsed }) => ($collapsed ? '1' : '0')};
      display: ${({ $collapsed }) => ($collapsed ? 'block' : 'none')};
    }
  }
  
  p {
    margin: 5px 0 0;
    font-size: 0.9rem;
    opacity: 0.8;
    display: ${({ $collapsed }) => ($collapsed ? 'none' : 'block')};
    transition: opacity 0.2s ease;
  }

  @media (max-width: 768px) {
    padding: 15px 1; 
    margin-bottom: 15px;
    margin-top: 8px; 
    
    h2 {
      font-size: 1.8rem !important;
      opacity: 3 !important;
      
      &::before {
        display: none !important;
      }
    }
  }
`;


export const NavMenu = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  flex: 1;
  overflow-y: auto; /* Scroll se menu for muito longo */
  
  
  scrollbar-width: thin;
  scrollbar-color: rgba(255,255,255,0.2) transparent;
  
  &::-webkit-scrollbar {
    width: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background-color: rgba(255,255,255,0.2);
    border-radius: 4px;
  }

  @media (max-width: 768px) {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 5px;
    overflow-y: visible;
  }
`;


export const NavItem = styled.li<NavItemProps>`
  padding: 12px 20px;
  margin: 4px 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 8px;
  display: flex;
  align-items: center;
  color: white;
  background-color: ${({ $active }) => ($active ? 'rgba(255, 255, 255, 0.2)' : 'transparent')};
  font-weight: ${({ $active }) => ($active ? '600' : '400')};
  position: relative; /* Para tooltip */
  white-space: nowrap;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
  
  svg {
    margin-right: ${({ $collapsed }) => ($collapsed ? '0' : '12px')};
    min-width: 24px;
    transition: margin 0.3s ease;
  }

  
  @media (min-width: 769px) {
    &::after {
      content: attr(data-label);
      position: absolute;
      left: calc(100% + 10px);
      top: 50%;
      transform: translateY(-50%) scale(0.8);
      background: #1a252f;
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.85rem;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: all 0.2s ease;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    
    &:hover::after {
      opacity: ${({ $collapsed }) => ($collapsed ? '1' : '0')};
      transform: translateY(-50%) scale(1);
    }
  }

  @media (max-width: 768px) {
    padding: 10px 15px;
    margin: 3px;
    font-size: 0.9rem;
    
    svg {
      margin-right: 8px;
    }
  }
`;


export const UserInfo = styled.div<CollapsibleProps>`
  padding: 15px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: auto;
  display: flex;
  flex-direction: row; /* 🔑 Alinha horizontalmente */
  align-items: center;
  justify-content: space-between; /* 🔑 Texto à esquerda, botão à direita */
  gap: 10px;

  p {
    margin: 0;
    font-size: 0.85rem;
    opacity: 0.8;
    display: ${({ $collapsed }) => ($collapsed ? 'none' : 'block')};
    transition: opacity 0.2s ease;
    white-space: nowrap;
  }

  
  @media (min-width: 769px) {
    ${({ $collapsed }) => $collapsed && `
      justify-content: center;
      padding: 10px 5px;
    `}
  }

  @media (max-width: 768px) {
    justify-content: space-between;
    padding: 10px 15px;
  }
`;

export const ToggleButton = styled.button<{ $collapsed?: boolean }>`
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 6px;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.85rem;
  white-space: nowrap;
  flex-shrink: 0; /* 🔑 Não deixa o botão encolher */
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.25);
    transform: scale(1.05);
  }

  
  @media (min-width: 769px) {
    ${({ $collapsed }) => $collapsed && `
      width: 40px;
      height: 40px;
      padding: 0;
      border-radius: 8px;
    `}
  }

  
  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
    padding: 0;
    border-radius: 8px;
    
    span {
      display: none;
    }
  }
`;


export const MobileOverlay = styled.div<{ $visible: boolean }>`
  display: none;
  
  @media (max-width: 768px) {
    display: ${({ $visible }) => ($visible ? 'block' : 'none')};
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 99;
    backdrop-filter: blur(2px);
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
  background-color: rgba(255, 255, 255, 0.1);
  padding: 25px;
  border-radius: 10px;
  color: white;
  backdrop-filter: blur(10px);

  h2 {
    color: white;
    margin-top: 0;
    margin-bottom: 20px;
    font-size: 1.8rem;
  }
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

export const ActionCard = styled.div`
  background-color: rgba(255, 255, 255, 0.15);
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: white;

  &:hover {
    background-color: rgba(255, 255, 255, 0.25);
    transform: translateY(-2px);
  }

  svg {
    font-size: 2rem;
    margin-bottom: 10px;
    color: white;
  }

  h3 {
    margin: 10px 0 5px;
    font-size: 1.2rem;
    color: white;
  }

  p {
    margin: 0;
    font-size: 0.9rem;
    opacity: 0.9;
    color: white;
  }
`;

export const ActivitiesSection = styled.section`
  background: white;
  border-radius: 8px;
  padding: 20px;
  margin-top: 30px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
`;

export const ActivityItem = styled.div`
  padding: 15px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &:last-child {
    border-bottom: none;
  }

  .activity-title {
    font-weight: 600;
    color: #333;
  }

  .activity-time {
    color: #666;
    font-size: 0.9rem;
  }
`;

export const TabContent = styled.div`
  border: 2px dashed rgba(255, 255, 255, 0.3);
  padding: 30px;
  text-align: center;
  border-radius: 8px;
  margin-top: 20px;
  color: white;
  
  p {
    color: rgba(255, 255, 255, 0.8);
  }
`;

export const TabTitle = styled.h1`
  font-size: 28px;
  color: white;
  margin-bottom: 20px;
  font-weight: 700;
  border-bottom: 2px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 10px;
`;