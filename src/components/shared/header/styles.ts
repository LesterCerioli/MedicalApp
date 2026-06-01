import styled from "styled-components";

export const Container = styled.header`
  
`

export const NavBar = styled.nav`
  display: flex;
  justify-content: flex-start;   /* desktop: tudo à esquerda */
  align-items: center;
  gap: 2rem;                     /* espaço entre logo e links */
  width: 100%;
  padding: 0 80px;
  background: #382EC4;
  
  &.fixed {
    position: fixed;
    width: 100%;
    top: 0;
    left: 0;
    right: 0;
    background-color: #382EC4;
    z-index: 1000;
  }

  @media (max-width: 1000px) {
    justify-content: space-between;  /* mobile: mantém como estava */
    gap: 0;
    padding: 0 40px;
  }
`;

export const HamburgerMenu = styled.div`
  display: none;
  flex-direction: column;
  cursor: pointer;

  .bar {
    width: 30px;
    height: 3px;
    background-color: #FFF;
    margin: 3px 0;
  }

  @media (max-width: 1000px) {
    display: flex;
  }
`

export const MajorLinksContainer = styled.div`
  display: flex;
  align-items: center;

  @media (max-width: 1000px) {
    width: 0;
  }
`;

export const LinksContainer = styled.div`
  display: flex;
  gap: 2rem; // Adicionado espaçamento entre os itens
  padding: 0 1rem; // Reduzido o padding
  transition: transform 0.3s ease-in-out;

  &.show-links {
    transform: translateY(0);
    display: flex;
  }

  @media (max-width: 1000px) {
    flex-direction: column;
    position: fixed;
    justify-content: flex-start;
    align-items: center;
    top: 0;
    right: 0;
    width: 100%;
    height: 100vh;
    padding-top: 5rem;
    background: #382EC4;
    z-index: 1000;
    transform: translateX(100%);
    gap: 1.5rem; // Espaçamento menor para mobile
  }
`;

export const Link = styled.a`
  color: #FFF;
  font-family: Montserrat;
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap; // Impede que o texto quebre em várias linhas
  padding: 0.5rem 0;
  position: relative;
  
  &:hover::after {
    width: 100%;
    border-bottom: 2px solid white;
  }
  
  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 0;
    border-bottom: 2px solid transparent;
    transition: width 0.3s ease;
  }

  @media (max-width: 1000px) {
    font-size: 1.2rem;
  }
`;


export const CloseButton = styled.button`
  background-color: transparent;
  border: none;
  color: #FFF;
  font-size: 20px;
  margin-top: 5px;
  cursor: pointer;
  padding-bottom: 10px;
`