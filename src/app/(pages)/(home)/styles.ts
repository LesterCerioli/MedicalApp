import styled from "styled-components";

interface ContainerProps {}

export const Container = styled.div<ContainerProps>`
  background-color: #4f98a0;
  display: flex;
  flex-direction: column; /* Stack children vertically */
  align-items: center; /* Center horizontally */
  padding-top: 50px;
  gap: 32px; /* Space between stacked elements */

  button {
    text-transform: uppercase;
    padding: 12px 25px;
    border-radius: 4px;
    border: none;
    cursor: pointer;
    font-weight: 700;
    letter-spacing: 0.071em;
    font-size: 14px;
    transition: all ease-in-out 0.2s;

    &:hover {
      transform: scale(1.1);
    }
  }
`;

export const ImageSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px; /* Space between image and card */
`;

export const Cokkies = styled.div`
  height: 100%;
  position: sticky;
  bottom: 20px;
  right: 20px;
  z-index: 100;
`;
