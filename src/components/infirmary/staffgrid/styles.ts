import styled from "styled-components";

export const GridContainer = styled.div`
  width: 100%;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 20px;
`;

export const GridHeader = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  background-color: #3498db;
  color: white;
  font-weight: 600;
`;

export const GridHeaderCell = styled.div`
  padding: 12px 16px;
  text-align: left;
`;

export const GridBody = styled.div`
  display: grid;
  grid-template-rows: auto;
`;

export const GridRow = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  border-bottom: 1px solid #e0e0e0;
  background-color: white;
  
  &:nth-child(even) {
    background-color: #f9f9f9;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

export const GridCell = styled.div`
  padding: 12px 16px;
  color: #2c3e50;
`;