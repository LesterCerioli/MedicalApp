import styled from "styled-components";

interface DescriptionProps {
  $completed: boolean;
}

export const ItemContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #e2e8f0;
  transition: all 0.2s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: #f8fafc;
  }
`;

export const Checkbox = styled.input`
  margin-right: 12px;
  min-width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #4f98a0;

  &:checked {
    background-color: #4f98a0;
  }
`;

export const Description = styled.div<DescriptionProps>`
  flex: 1;
  color: ${({ $completed }) => ($completed ? '#94a3b8' : '#1e293b')};
  text-decoration: ${({ $completed }) => ($completed ? 'line-through' : 'none')};
  font-size: 14px;
  line-height: 1.4;
  transition: all 0.2s ease;
`;

export const Time = styled.div`
  color: #64748b;
  font-size: 12px;
  min-width: 80px;
  text-align: right;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;