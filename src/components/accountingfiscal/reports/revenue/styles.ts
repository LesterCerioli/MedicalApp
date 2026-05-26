import styled, { css, keyframes } from "styled-components";

// ── Design Tokens ─────────────────────────────────────────────────────────────

export const tokens = {
  // Backgrounds
  bgPage: "#0d1117",
  bgCard: "#161b27",
  bgCardHover: "#1a2133",
  bgSurface: "#1e2535",
  bgInput: "#1a2133",
  bgTableHead: "#141923",
  bgTableRowAlt: "#13182200",
  bgTableRowHover: "#1e2a3a",

  // Brand / Accent
  accent: "#00e5c0",
  accentHover: "#00ffda",
  accentDim: "rgba(0,229,192,0.12)",

  // Card icon colors
  iconBlue: "#3b82f6",
  iconBlueBg: "rgba(59,130,246,0.15)",
  iconTeal: "#10b981",
  iconTealBg: "rgba(16,185,129,0.15)",
  iconCyan: "#00e5c0",
  iconCyanBg: "rgba(0,229,192,0.12)",
  iconMint: "#34d399",
  iconMintBg: "rgba(52,211,153,0.12)",

  // Text
  textPrimary: "#e8edf5",
  textSecondary: "#8895aa",
  textMuted: "#4f5f72",

  // Borders
  borderSubtle: "rgba(255,255,255,0.06)",
  borderFocus: "#00e5c0",

  // Status
  statusPaid: "#10b981",
  statusPaidBg: "rgba(16,185,129,0.12)",
  statusPending: "#f59e0b",
  statusPendingBg: "rgba(245,158,11,0.12)",
  statusCancelled: "#ef4444",
  statusCancelledBg: "rgba(239,68,68,0.12)",
  statusRefunded: "#8b5cf6",
  statusRefundedBg: "rgba(139,92,246,0.12)",

  // Misc
  radius: "12px",
  radiusSm: "8px",
  radiusXs: "6px",
  shadow: "0 4px 24px rgba(0,0,0,0.35)",
  fontMono: "'JetBrains Mono', 'Fira Code', monospace",
  fontSans: "'DM Sans', 'Segoe UI', sans-serif",
  transition: "all 0.18s ease",
};

// ── Keyframes ─────────────────────────────────────────────────────────────────

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const spin = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`;

const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.5; }
`;

// ── Page Layout ───────────────────────────────────────────────────────────────

export const PageWrapper = styled.div`
  min-height: 100vh;
  background: ${tokens.bgPage};
  font-family: ${tokens.fontSans};
  color: ${tokens.textPrimary};
  padding: 28px 32px 48px;
  animation: ${fadeIn} 0.3s ease both;

  @media (max-width: 768px) {
    padding: 16px 16px 32px;
  }
`;

// ── Header ────────────────────────────────────────────────────────────────────

export const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 28px;
  flex-wrap: wrap;
  gap: 16px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 20px;
  }
`;

export const HeaderTitle = styled.h1`
  font-size: 22px;
  font-weight: 700;
  color: ${tokens.textPrimary};
  letter-spacing: -0.3px;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

export const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }
`;

export const SearchWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const SearchIcon = styled.span`
  position: absolute;
  left: 12px;
  color: ${tokens.textMuted};
  display: flex;
  align-items: center;
  pointer-events: none;
`;

export const SearchInput = styled.input`
  background: ${tokens.bgSurface};
  border: 1px solid ${tokens.borderSubtle};
  border-radius: ${tokens.radiusSm};
  color: ${tokens.textPrimary};
  font-family: ${tokens.fontSans};
  font-size: 13px;
  padding: 8px 14px 8px 36px;
  width: 200px;
  outline: none;
  transition: ${tokens.transition};

  &::placeholder { color: ${tokens.textMuted}; }

  &:focus {
    border-color: ${tokens.borderFocus};
    background: ${tokens.bgInput};
    box-shadow: 0 0 0 3px ${tokens.accentDim};
  }

  @media (max-width: 768px) {
    width: 100%;
    font-size: 16px; /* Previne zoom no iOS */
  }
`;

export const CompanySelector = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background: ${tokens.bgSurface};
  border: 1px solid ${tokens.borderSubtle};
  border-radius: ${tokens.radiusSm};
  color: ${tokens.textPrimary};
  font-family: ${tokens.fontSans};
  font-size: 13px;
  font-weight: 500;
  padding: 8px 14px;
  cursor: pointer;
  transition: ${tokens.transition};
  white-space: nowrap;

  &:hover {
    border-color: ${tokens.accent};
    color: ${tokens.accent};
  }

  svg { opacity: 0.7; }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: space-between;
  }
`;

// ── Summary Cards ─────────────────────────────────────────────────────────────

export const CardsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 520px)  { grid-template-columns: 1fr; }
`;

export const SummaryCard = styled.div`
  background: ${tokens.bgCard};
  border: 1px solid ${tokens.borderSubtle};
  border-radius: ${tokens.radius};
  padding: 20px 22px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  transition: ${tokens.transition};
  animation: ${fadeIn} 0.35s ease both;

  &:hover {
    background: ${tokens.bgCardHover};
    border-color: rgba(255,255,255,0.1);
    transform: translateY(-1px);
    box-shadow: ${tokens.shadow};
  }

  @media (max-width: 768px) {
    padding: 16px;
    gap: 12px;
  }
`;

export const CardIconWrapper = styled.div<{ color: "blue" | "teal" | "cyan" | "mint" }>`
  width: 42px;
  height: 42px;
  border-radius: ${tokens.radiusSm};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  ${({ color }) =>
    color === "blue" && css`background: ${tokens.iconBlueBg}; color: ${tokens.iconBlue};`}
  ${({ color }) =>
    color === "teal" && css`background: ${tokens.iconTealBg}; color: ${tokens.iconTeal};`}
  ${({ color }) =>
    color === "cyan" && css`background: ${tokens.iconCyanBg}; color: ${tokens.iconCyan};`}
  ${({ color }) =>
    color === "mint" && css`background: ${tokens.iconMintBg}; color: ${tokens.iconMint};`}

  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
  }
`;

export const CardLabel = styled.p`
  font-size: 12px;
  color: ${tokens.textSecondary};
  margin: 0 0 4px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.6px;

  @media (max-width: 768px) {
    font-size: 11px;
  }
`;

export const CardValue = styled.p`
  font-size: 24px;
  font-weight: 700;
  color: ${tokens.textPrimary};
  margin: 0;
  letter-spacing: -0.5px;
  font-variant-numeric: tabular-nums;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

// ── Filters Bar ───────────────────────────────────────────────────────────────

export const FiltersBar = styled.div`
  background: ${tokens.bgCard};
  border: 1px solid ${tokens.borderSubtle};
  border-radius: ${tokens.radius};
  padding: 16px 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    padding: 12px;
    gap: 8px;
  }
`;

export const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const FilterRangeGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;

  @media (max-width: 768px) {
    width: 100%;
    flex-direction: column;
    gap: 8px;
  }
`;

const inputBase = css`
  background: ${tokens.bgInput};
  border: 1px solid ${tokens.borderSubtle};
  border-radius: ${tokens.radiusXs};
  color: ${tokens.textPrimary};
  font-family: ${tokens.fontSans};
  font-size: 13px;
  padding: 8px 12px;
  outline: none;
  transition: ${tokens.transition};
  height: 36px;

  &::placeholder { color: ${tokens.textMuted}; }

  &:focus {
    border-color: ${tokens.borderFocus};
    box-shadow: 0 0 0 3px ${tokens.accentDim};
  }

  @media (max-width: 768px) {
    width: 100%;
    font-size: 16px; /* Previne zoom no iOS */
  }
`;

export const FilterSelect = styled.select`
  ${inputBase}
  cursor: pointer;
  padding-right: 28px;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%238895aa' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  min-width: 130px;

  option { background: ${tokens.bgSurface}; }

  @media (max-width: 768px) {
    min-width: 100%;
  }
`;

export const FilterInput = styled.input`
  ${inputBase}
  min-width: 120px;

  &[type="date"] {
    color-scheme: dark;
    min-width: 140px;
  }

  &[type="number"] {
    min-width: 100px;
  }

  @media (max-width: 768px) {
    min-width: 100%;
  }
`;

export const ClearButton = styled.button`
  background: transparent;
  border: 1px solid ${tokens.borderSubtle};
  border-radius: ${tokens.radiusXs};
  color: ${tokens.textSecondary};
  font-family: ${tokens.fontSans};
  font-size: 13px;
  font-weight: 500;
  padding: 0 16px;
  height: 36px;
  cursor: pointer;
  transition: ${tokens.transition};
  white-space: nowrap;

  &:hover {
    border-color: ${tokens.textSecondary};
    color: ${tokens.textPrimary};
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 10px;
    height: auto;
  }
`;

export const FilterButton = styled.button`
  background: ${tokens.accent};
  border: none;
  border-radius: ${tokens.radiusXs};
  color: #0d1117;
  font-family: ${tokens.fontSans};
  font-size: 13px;
  font-weight: 700;
  padding: 0 22px;
  height: 36px;
  cursor: pointer;
  transition: ${tokens.transition};
  white-space: nowrap;
  letter-spacing: 0.2px;

  &:hover {
    background: ${tokens.accentHover};
    box-shadow: 0 0 16px rgba(0,229,192,0.3);
  }

  &:active { transform: scale(0.97); }

  @media (max-width: 768px) {
    width: 100%;
    padding: 10px;
    height: auto;
  }
`;

// ── Table Section ─────────────────────────────────────────────────────────────

export const TableSection = styled.section`
  background: ${tokens.bgCard};
  border: 1px solid ${tokens.borderSubtle};
  border-radius: ${tokens.radius};
  overflow: hidden;
  position: relative;
  min-height: 200px;
`;

export const TableContainer = styled.div`
  overflow-x: auto;
  width: 100%;

  &::-webkit-scrollbar { height: 6px; }
  &::-webkit-scrollbar-track { background: transparent; }
  &::-webkit-scrollbar-thumb { background: ${tokens.borderSubtle}; border-radius: 3px; }
`;

export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  min-width: 900px;

  @media (max-width: 768px) {
    font-size: 12px;
  }
`;

export const Thead = styled.thead`
  background: ${tokens.bgTableHead};
  position: sticky;
  top: 0;
  z-index: 1;
`;

export const Tbody = styled.tbody``;

export const Tr = styled.tr`
  border-bottom: 1px solid ${tokens.borderSubtle};
  transition: background 0.12s ease;

  tbody & {
    &:hover { background: ${tokens.bgTableRowHover}; }
    &:nth-child(even) { background: rgba(255,255,255,0.018); }
    &:nth-child(even):hover { background: ${tokens.bgTableRowHover}; }
    &:last-child { border-bottom: none; }
  }
`;

export const Th = styled.th<{ sortable?: boolean }>`
  padding: 13px 16px;
  text-align: left;
  font-size: 11px;
  font-weight: 600;
  color: ${tokens.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.7px;
  white-space: nowrap;
  user-select: none;

  ${({ sortable }) =>
    sortable &&
    css`
      cursor: pointer;
      &:hover { color: ${tokens.textPrimary}; }
    `}

  @media (max-width: 768px) {
    padding: 10px 12px;
    font-size: 10px;
  }
`;

export const Td = styled.td<{ numeric?: boolean; mono?: boolean }>`
  padding: 13px 16px;
  color: ${tokens.textPrimary};
  white-space: nowrap;
  vertical-align: middle;

  ${({ numeric }) => numeric && css`
    font-variant-numeric: tabular-nums;
    font-weight: 500;
  `}

  ${({ mono }) => mono && css`
    font-family: ${tokens.fontMono};
    font-size: 11.5px;
    color: ${tokens.textSecondary};
  `}

  @media (max-width: 768px) {
    padding: 10px 12px;
  }
`;

export const SortIcon = styled.span<{ active?: boolean }>`
  display: inline-block;
  margin-left: 4px;
  color: ${({ active }) => (active ? tokens.accent : tokens.textMuted)};
  font-size: 11px;
`;

// ── Status Badge ──────────────────────────────────────────────────────────────

export const StatusBadge = styled.span<{ status: string }>`
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.2px;

  ${({ status }) =>
    status === "paid" &&
    css`
      background: ${tokens.statusPaidBg};
      color: ${tokens.statusPaid};
    `}
  ${({ status }) =>
    status === "pending" &&
    css`
      background: ${tokens.statusPendingBg};
      color: ${tokens.statusPending};
    `}
  ${({ status }) =>
    status === "cancelled" &&
    css`
      background: ${tokens.statusCancelledBg};
      color: ${tokens.statusCancelled};
    `}
  ${({ status }) =>
    status === "refunded" &&
    css`
      background: ${tokens.statusRefundedBg};
      color: ${tokens.statusRefunded};
    `}

  @media (max-width: 768px) {
    font-size: 10px;
    padding: 2px 8px;
  }
`;

// ── Pagination ────────────────────────────────────────────────────────────────

export const Pagination = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  border-top: 1px solid ${tokens.borderSubtle};
  flex-wrap: wrap;
  gap: 12px;

  @media (max-width: 520px) { 
    justify-content: center; 
    flex-direction: column;
    padding: 12px;
  }
`;

export const PageInfo = styled.span`
  font-size: 12.5px;
  color: ${tokens.textSecondary};

  @media (max-width: 768px) {
    font-size: 11px;
    text-align: center;
    width: 100%;
  }
`;

export const PageButtons = styled.div`
  display: flex;
  gap: 4px;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`;

export const PageBtn = styled.button<{ active?: boolean }>`
  min-width: 32px;
  height: 32px;
  padding: 0 6px;
  border-radius: ${tokens.radiusXs};
  border: 1px solid ${({ active }) => (active ? tokens.accent : tokens.borderSubtle)};
  background: ${({ active }) => (active ? tokens.accentDim : "transparent")};
  color: ${({ active }) => (active ? tokens.accent : tokens.textSecondary)};
  font-family: ${tokens.fontSans};
  font-size: 13px;
  font-weight: ${({ active }) => (active ? "600" : "400")};
  cursor: pointer;
  transition: ${tokens.transition};

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  &:not(:disabled):hover {
    border-color: ${tokens.accent};
    color: ${tokens.accent};
  }

  @media (max-width: 768px) {
    min-width: 36px;
    height: 36px;
    font-size: 14px;
  }
`;

// ── Loading / Empty ───────────────────────────────────────────────────────────

export const LoadingOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(13,17,23,0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  border-radius: ${tokens.radius};
  backdrop-filter: blur(2px);
`;

export const Spinner = styled.div`
  width: 32px;
  height: 32px;
  border: 2.5px solid ${tokens.borderSubtle};
  border-top-color: ${tokens.accent};
  border-radius: 50%;
  animation: ${spin} 0.75s linear infinite;
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 24px;
  gap: 14px;
  animation: ${pulse} 2.5s ease infinite;
`;

export const EmptyIcon = styled.span`
  font-size: 36px;
  opacity: 0.3;
`;

export const EmptyText = styled.p`
  font-size: 14px;
  color: ${tokens.textMuted};
  text-align: center;
  margin: 0;
  max-width: 360px;
  line-height: 1.6;

  @media (max-width: 768px) {
    font-size: 13px;
    padding: 0 16px;
  }
`;