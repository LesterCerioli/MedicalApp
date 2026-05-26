import styled from "styled-components";

export const CardContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 40px 0;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 12px;
`;

export const CardImage = styled.img`
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 8px;
`;

export const CardText = styled.p`
  font-size: 16px;
  color: #333;
  max-width: 500px;
`;
