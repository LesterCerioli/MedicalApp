import styled from "styled-components";

export const Container = styled.div`
  background-color: #4f98a0;
  padding-top: 60px;
  overflow: hidden;
  position: relative;
`;

export const CarouselContainer = styled.div`
  width: 100%;
  overflow: hidden;
  position: relative;
`;

export const CarouselTrack = styled.div`
  display: flex;
  height: 100%;
  overflow-x: scroll; /* Adicione isso */
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;

  &::-webkit-scrollbar {
    display: none;
  }
`;


export const CarouselSlide = styled.div<{ $slideWidth: string; $slideHeight: string }>`
  flex: 0 0 auto;
  width: ${props => props.$slideWidth};
  min-width: ${props => props.$slideWidth};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: ${props => props.$slideHeight};
    object-fit: contain;
  }
`;

export const Navigation = styled.div`
  display: none; 
`;

export const NavButton = styled.button<{ $buttonBackground: string; $buttonColor: string }>`
  text-transform: uppercase;
  padding: 12px 25px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-weight: 700;
  letter-spacing: 0.071em;
  font-size: 14px;
  transition: all ease-in-out 0.2s;
  background-color: ${props => props.$buttonBackground};
  color: ${props => props.$buttonColor};

  &:hover {
    transform: scale(1.1);
    background-color: ${props =>
      props.$buttonBackground === 'white' ? '#f0f0f0' : props.theme.darken(props.$buttonBackground, 0.1)};
  }
`;
