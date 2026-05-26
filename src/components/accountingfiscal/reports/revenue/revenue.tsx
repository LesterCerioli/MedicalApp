"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  PageWrapper,
  Header,
  HeaderTitle,
  HeaderRight,
  CompanySelector,
  CardsGrid,
  SummaryCard,
  CardIconWrapper,
  CardLabel,
  CardValue,
  FiltersBar,
  FilterGroup,
  FilterSelect,
  FilterInput,
  FilterRangeGroup,
  ClearButton,
  FilterButton,
  TableSection,
  TableContainer,
  StyledTable,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  SortIcon,
  Pagination,
  PageInfo,
  PageButtons,
  PageBtn,
  EmptyState,
  EmptyIcon,
  EmptyText,
  LoadingOverlay,
  Spinner,
  StatusBadge,
  SearchWrapper,
  SearchIcon,
  SearchInput,
} from "./styles";


export interface BillingRecord {
  id: string;
  paymentDate: string; 
  patientName: string;
  serviceDescription: string;
  grossValue: number;
  netValue: number;
  paymentMethod: "stripe" | "insurance" | "cash" | "card" | "pix" | "other";
  reference: string;
  status: "paid" | "pending" | "cancelled" | "refunded";
}

interface Filters {
  fiscalYear: number;
  startDate: string;
  endDate: string;
  patientName: string;
  minValue: string;
  maxValue: string;
  status: string;
  paymentMethod: string;
}

type SortField = "paymentDate" | "patientName" | "grossValue" | "netValue";
type SortDir = "asc" | "desc";


const MOCK_DATA: BillingRecord[] = Array.from({ length: 87 }, (_, i) => {
  const methods: BillingRecord["paymentMethod"][] = [
    "stripe",
    "insurance",
    "cash",
    "card",
    "pix",
  ];
  const statuses: BillingRecord["status"][] = [
    "paid",
    "paid",
    "paid",
    "pending",
    "cancelled",
    "refunded",
  ];
  const patients = [
    "Ana Souza",
    "Carlos Mendes",
    "Fernanda Lima",
    "João Pereira",
    "Mariana Costa",
    "Roberto Alves",
    "Patrícia Nunes",
    "Gustavo Rocha",
  ];
  const services = [
    "General Medical Consultation",
    "Laboratory Blood Test",
    "Ultrasonography",
    "Physical Therapy",
    "Cardiology Appointment",
    "Radiography",
    "Psychological Therapy",
    "ECG",
  ];
  const gross = Math.round((80 + Math.random() * 920) * 100) / 100;
  const net = Math.round(gross * (0.75 + Math.random() * 0.2) * 100) / 100;
  const date = new Date(2025, Math.floor(Math.random() * 12), Math.floor(1 + Math.random() * 28));
  return {
    id: `USD${i + 1}`,
    paymentDate: date.toISOString(),
    patientName: patients[i % patients.length],
    serviceDescription: services[i % services.length],
    grossValue: gross,
    netValue: net,
    paymentMethod: methods[i % methods.length],
    reference: `TXN-${100000 + i}`,
    status: statuses[i % statuses.length],
  };
});


function useBillingData(filters: Filters) {
  const [data, setData] = useState<BillingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(() => {
    setLoading(true);
    setError(null);
    
    const timer = setTimeout(() => {
      try {
        let result = [...MOCK_DATA];

        if (filters.fiscalYear) {
          result = result.filter(
            (r) => new Date(r.paymentDate).getFullYear() === filters.fiscalYear
          );
        }
        if (filters.startDate) {
          result = result.filter(
            (r) => new Date(r.paymentDate) >= new Date(filters.startDate)
          );
        }
        if (filters.endDate) {
          result = result.filter(
            (r) => new Date(r.paymentDate) <= new Date(filters.endDate)
          );
        }
        if (filters.patientName) {
          result = result.filter((r) =>
            r.patientName.toLowerCase().includes(filters.patientName.toLowerCase())
          );
        }
        if (filters.minValue) {
          result = result.filter((r) => r.grossValue >= parseFloat(filters.minValue));
        }
        if (filters.maxValue) {
          result = result.filter((r) => r.grossValue <= parseFloat(filters.maxValue));
        }
        if (filters.status) {
          result = result.filter((r) => r.status === filters.status);
        }
        if (filters.paymentMethod) {
          result = result.filter((r) => r.paymentMethod === filters.paymentMethod);
        }

        setData(result);
      } catch {
        setError("Failed to fetch billing data. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [filters]);

  useEffect(() => {
    const cleanup = fetchData();
    return cleanup;
  }, [fetchData]);

  return { data, loading, error };
}

const formatCurrency = (val: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "USD" }).format(val);

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR");
};

const paymentMethodLabel: Record<string, string> = {
  stripe: "Stripe",
  insurance: "Seguro",
  cash: "Dinheiro",
  card: "Cartão",
  pix: "PIX",
  other: "Outro",
};


const IconBilling = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /><line x1="12" y1="12" x2="12" y2="16" /><line x1="10" y1="14" x2="14" y2="14" />
  </svg>
);

const IconReceived = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" /><polyline points="16 7 22 7 22 13" />
  </svg>
);

const IconTransactions = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" /><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
  </svg>
);

const IconTicket = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" /><path d="M12 6v6l4 2" />
  </svg>
);

const IconSearch = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconChevronDown = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const IconEmpty = () => (
  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.35">
    <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);


const YEARS = [2026, 2025, 2024, 2023, 2022];
const PAGE_SIZE = 20;

const DEFAULT_FILTERS: Filters = {
  fiscalYear: new Date().getFullYear(),
  startDate: "",
  endDate: "",
  patientName: "",
  minValue: "",
  maxValue: "",
  status: "",
  paymentMethod: "",
};

export default function BillingReport() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState<{ field: SortField; dir: SortDir }>({
    field: "paymentDate",
    dir: "desc",
  });
  const [page, setPage] = useState(1);

  const { data, loading, error } = useBillingData(appliedFilters);

  
  const sorted = useMemo(() => {
    return [...data].sort((a, b) => {
      let av: number | string = a[sort.field] as string;
      let bv: number | string = b[sort.field] as string;
      if (sort.field === "paymentDate") {
        av = new Date(a.paymentDate).getTime();
        bv = new Date(b.paymentDate).getTime();
      }
      if (av < bv) return sort.dir === "asc" ? -1 : 1;
      if (av > bv) return sort.dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sort]);

  
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  
  const summary = useMemo(() => {
    const totalBilled = data.reduce((s, r) => s + r.grossValue, 0);
    const totalReceived = data.reduce((s, r) => s + r.netValue, 0);
    const count = data.length;
    const avg = count > 0 ? totalBilled / count : 0;
    return { totalBilled, totalReceived, count, avg };
  }, [data]);

  const handleFilterChange = <K extends keyof Filters>(key: K, value: Filters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    setAppliedFilters(filters);
    setPage(1);
  };

  const clearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  const toggleSort = (field: SortField) => {
    setSort((prev) =>
      prev.field === field
        ? { field, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { field, dir: "asc" }
    );
  };

  const sortIcon = (field: SortField) => {
    if (sort.field !== field) return <SortIcon>↕</SortIcon>;
    return <SortIcon active>{sort.dir === "asc" ? "↑" : "↓"}</SortIcon>;
  };

  return (
    <PageWrapper>
      <br />
      <Header>
        <br />
        <HeaderTitle>Fiscal Billing Report</HeaderTitle>
        <HeaderRight>
          <SearchWrapper>
            <SearchIcon><IconSearch /></SearchIcon>
            <SearchInput placeholder="Search..." />
          </SearchWrapper>
          <CompanySelector>
            Comenior <IconChevronDown />
          </CompanySelector>
        </HeaderRight>
      </Header>

      {/* Summary Cards */}
      <CardsGrid>
        <SummaryCard>
          <CardIconWrapper color="blue"><IconBilling /></CardIconWrapper>
          <div>
            <CardLabel>Total Billed</CardLabel>
            <CardValue>{formatCurrency(summary.totalBilled)}</CardValue>
          </div>
        </SummaryCard>
        <SummaryCard>
          <CardIconWrapper color="teal"><IconReceived /></CardIconWrapper>
          <div>
            <CardLabel>Total Received</CardLabel>
            <CardValue>{formatCurrency(summary.totalReceived)}</CardValue>
          </div>
        </SummaryCard>
        <SummaryCard>
          <CardIconWrapper color="cyan"><IconTransactions /></CardIconWrapper>
          <div>
            <CardLabel>Transactions</CardLabel>
            <CardValue>{summary.count.toLocaleString("pt-BR")}</CardValue>
          </div>
        </SummaryCard>
        <SummaryCard>
          <CardIconWrapper color="mint"><IconTicket /></CardIconWrapper>
          <div>
            <CardLabel>Medical Ticket</CardLabel>
            <CardValue>{formatCurrency(summary.avg)}</CardValue>
          </div>
        </SummaryCard>
      </CardsGrid>

      {/* Filters */}
      <FiltersBar>
        <FilterGroup>
          <FilterSelect
            value={filters.fiscalYear}
            onChange={(e) => handleFilterChange("fiscalYear", Number(e.target.value))}
          >
            {YEARS.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </FilterSelect>
        </FilterGroup>

        <FilterGroup>
          <FilterInput
            type="date"
            placeholder="Start ate"
            value={filters.startDate}
            onChange={(e) => handleFilterChange("startDate", e.target.value)}
          />
        </FilterGroup>

        <FilterGroup>
          <FilterInput
            type="date"
            placeholder="End Date"
            value={filters.endDate}
            onChange={(e) => handleFilterChange("endDate", e.target.value)}
          />
        </FilterGroup>

        <FilterGroup>
          <FilterInput
            type="text"
            placeholder="Patient"
            value={filters.patientName}
            onChange={(e) => handleFilterChange("patientName", e.target.value)}
          />
        </FilterGroup>

        <FilterGroup>
          <FilterSelect
            value={filters.status}
            onChange={(e) => handleFilterChange("status", e.target.value)}
          >
            <option value="">Status</option>
            <option value="paid">Paid</option>
            <option value="pending">Pending</option>
            <option value="cancelled">Cancelled</option>
            <option value="refunded">Refunded</option>
          </FilterSelect>
        </FilterGroup>

        <FilterGroup>
          <FilterSelect
            value={filters.paymentMethod}
            onChange={(e) => handleFilterChange("paymentMethod", e.target.value)}
          >
            <option value="">Payment Method</option>
            
          </FilterSelect>
        </FilterGroup>

        <FilterRangeGroup>
          <FilterInput
            type="number"
            placeholder="Valor Mín."
            value={filters.minValue}
            onChange={(e) => handleFilterChange("minValue", e.target.value)}
          />
          <FilterInput
            type="number"
            placeholder="Valor Máx."
            value={filters.maxValue}
            onChange={(e) => handleFilterChange("maxValue", e.target.value)}
          />
        </FilterRangeGroup>

        <ClearButton onClick={clearFilters}>Clear Filters</ClearButton>
        <FilterButton onClick={applyFilters}>Filter</FilterButton>
      </FiltersBar>

      {/* Table */}
      <TableSection>
        {loading && (
          <LoadingOverlay>
            <Spinner />
          </LoadingOverlay>
        )}

        {error && (
          <EmptyState>
            <EmptyIcon>⚠</EmptyIcon>
            <EmptyText>{error}</EmptyText>
          </EmptyState>
        )}

        {!loading && !error && paginated.length === 0 && (
          <EmptyState>
            <IconEmpty />
            <EmptyText>No results found with the selected filters.</EmptyText>
          </EmptyState>
        )}

        {!error && paginated.length > 0 && (
          <TableContainer>
            <StyledTable>
              <Thead>
                <Tr>
                  <Th onClick={() => toggleSort("paymentDate")} sortable>
                    Data de Pagamento {sortIcon("paymentDate")}
                  </Th>
                  <Th onClick={() => toggleSort("patientName")} sortable>
                    Nome do Paciente {sortIcon("patientName")}
                  </Th>
                  <Th>Descrição</Th>
                  <Th onClick={() => toggleSort("grossValue")} sortable>
                    Valor Bruto {sortIcon("grossValue")}
                  </Th>
                  <Th onClick={() => toggleSort("netValue")} sortable>
                    Valor Líquido {sortIcon("netValue")}
                  </Th>
                  <Th>Forma de Pagamento</Th>
                  <Th>Referência</Th>
                  <Th>Status</Th>
                </Tr>
              </Thead>
              <Tbody>
                {paginated.map((record) => (
                  <Tr key={record.id}>
                    <Td>{formatDate(record.paymentDate)}</Td>
                    <Td>{record.patientName}</Td>
                    <Td>{record.serviceDescription}</Td>
                    <Td numeric>{formatCurrency(record.grossValue)}</Td>
                    <Td numeric>{formatCurrency(record.netValue)}</Td>
                    <Td>{paymentMethodLabel[record.paymentMethod] ?? record.paymentMethod}</Td>
                    <Td mono>{record.reference}</Td>
                    <Td>
                      <StatusBadge status={record.status}>
                        {record.status === "paid" && "Pago"}
                        {record.status === "pending" && "Pendente"}
                        {record.status === "cancelled" && "Cancelado"}
                        {record.status === "refunded" && "Reembolsado"}
                      </StatusBadge>
                    </Td>
                  </Tr>
                ))}
              </Tbody>
            </StyledTable>
          </TableContainer>
        )}
        
        {totalPages > 1 && (
          <Pagination>
            <PageInfo>
              Exibindo {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, sorted.length)} de {sorted.length} registros
            </PageInfo>
            <PageButtons>
              <PageBtn onClick={() => setPage(1)} disabled={page === 1}>«</PageBtn>
              <PageBtn onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>‹</PageBtn>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const start = Math.max(1, Math.min(page - 2, totalPages - 4));
                return start + i;
              }).map((p) => (
                <PageBtn key={p} active={p === page} onClick={() => setPage(p)}>
                  {p}
                </PageBtn>
              ))}
              <PageBtn onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</PageBtn>
              <PageBtn onClick={() => setPage(totalPages)} disabled={page === totalPages}>»</PageBtn>
            </PageButtons>
          </Pagination>
        )}
      </TableSection>
    </PageWrapper>
  );
}
