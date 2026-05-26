import styled from "styled-components";

export const TableContainer = styled.div`
  margin-top: 1rem;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  h3 {
    font-size: 1.25rem;
    color: #333;
    margin-bottom: 1rem;
  }
`;

export const TableResponsiveWrapper = styled.div`
  @media (max-width: 768px) {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    display: block;
  }
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 1rem;

  th, td {
    border: 1px solid #ddd;
    padding: 0.75rem; // Default padding
    text-align: left;
    font-size: 0.9rem; // Default font size
    white-space: nowrap; // Prevent text wrapping in cells initially to see effect of overflow

    @media (max-width: 768px) {
      padding: 0.5rem 0.3rem; // Reduced padding for mobile
      font-size: 0.85rem; // Slightly smaller font for mobile
      white-space: normal; // Allow wrapping on mobile if still too wide
    }
  }

  th {
    background-color: #f2f2f2;
    font-weight: 600;
  }

  input[type="text"],
  input[type="string"] { // Assuming this is the primary input type used
    width: 100%;
    min-width: 100px; // Minimum width for inputs to be usable
    padding: 0.5rem; // Default padding
    border: 1px solid #ccc;
    border-radius: 4px;
    box-sizing: border-box;
    font-size: 0.9rem; // Default font size

    @media (max-width: 768px) {
      padding: 0.4rem; // Reduced padding
      font-size: 0.85rem; // Smaller font
      min-width: 80px; // Adjust min-width for smaller screens
    }
  }

  input:focus {
    outline: none;
    border-color: #4f98a0;
  }
`;

export const ActionButton = styled.button`
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: background-color 0.2s ease-in-out;

  &.remove {
    background-color: #e74c3c;
    color: white;
    margin-left: 0.5rem; /* If needed for spacing if there were other buttons */
  }

  &.remove:hover {
    background-color: #c0392b;
  }
`;

export const AddButton = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: #4f98a0;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: bold;
  text-transform: uppercase;
  transition: background-color 0.2s ease-in-out;
  align-self: flex-start;

  &:hover {
    background-color: #3e7a84;
  }

  @media (max-width: 768px) {
    width: 100%;
    margin-top: 0.5rem; // Add some space if it becomes full width
  }
`;
