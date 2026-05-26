import styled from "styled-components";

interface ChangeProps {
  $positive: boolean;
}

export const CardContainer = styled.div`
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
  border-left: 4px solid #4f98a0;
`;

export const Title = styled.h3`
  font-size: 14px;
  color: #64748b;
  margin: 0 0 10px 0;
`;

export const Value = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8px;
`;

export const Change = styled.div<ChangeProps>`
  font-size: 13px;
  color: ${({ $positive }) => $positive ? '#10b981' : '#ef4444'};
`;