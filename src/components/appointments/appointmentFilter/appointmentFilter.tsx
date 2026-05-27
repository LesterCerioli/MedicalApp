"use client";

import React, { useState, useRef, useEffect, useCallback, CSSProperties } from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

interface AppointmentResponse {
  organization_name: string;
  patient_name: string;
  doctor_name: string;
  user_email: string;
  specialization: string;
  date_time: string;
  notes: string;
  status: string;
  created_at: string;
  updated_at: string;
}

type FetchStatus = "idle" | "loading" | "success" | "error";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDateTime(isoString: string): string {
  return new Date(isoString).toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

function formatDateOnly(isoString: string): string {
  return new Date(isoString).toISOString().split("T")[0];
}

function filterByDate(
  appointments: AppointmentResponse[],
  filterDate: string
): AppointmentResponse[] {
  if (!filterDate.trim()) return appointments;
  return appointments.filter((a) => formatDateOnly(a.date_time) === filterDate);
}

const STATUS_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  scheduled: { bg: "#EFF6FF", text: "#1D4ED8", border: "#BFDBFE" },
  completed:  { bg: "#F0FDF4", text: "#15803D", border: "#BBF7D0" },
  cancelled:  { bg: "#FEF2F2", text: "#B91C1C", border: "#FECACA" },
  pending:    { bg: "#FFFBEB", text: "#B45309", border: "#FDE68A" },
};

function getStatusStyle(status: string): CSSProperties {
  const colors = STATUS_COLORS[status.toLowerCase()] ?? {
    bg: "#F3F4F6", text: "#374151", border: "#D1D5DB",
  };
  return {
    display: "inline-block",
    padding: "2px 10px",
    borderRadius: "9999px",
    fontSize: "0.72rem",
    fontWeight: 600,
    letterSpacing: "0.04em",
    textTransform: "capitalize",
    backgroundColor: colors.bg,
    color: colors.text,
    border: `1px solid ${colors.border}`,
  };
}

// ─── Auto-refresh interval (ms) ──────────────────────────────────────────────
const REFRESH_INTERVAL_MS = 30_000;

// ─── Styles ───────────────────────────────────────────────────────────────────

const S: Record<string, CSSProperties> = {
  container: {
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    maxWidth: 1100,
    margin: "0 auto",
    padding: "32px 24px",
    color: "#111827",
  },
  card: {
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 24px rgba(0,0,0,0.07)",
    overflow: "hidden",
  },
  header: {
    padding: "20px 28px",
    background: "linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },
  headerIcon: {
    width: 40,
    height: 40,
    background: "rgba(255,255,255,0.15)",
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    flexShrink: 0,
  },
  headerTitle: {
    margin: 0,
    fontSize: "1.2rem",
    fontWeight: 700,
    color: "#fff",
    letterSpacing: "-0.02em",
  },
  headerSub: {
    margin: "2px 0 0",
    fontSize: "0.78rem",
    color: "rgba(255,255,255,0.75)",
  },
  refreshBadge: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    background: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.25)",
    borderRadius: 20,
    padding: "4px 12px",
    fontSize: "0.75rem",
    color: "rgba(255,255,255,0.9)",
    fontWeight: 500,
    cursor: "pointer",
    flexShrink: 0,
    transition: "background 0.15s",
  },
  body: {
    padding: "24px 28px",
  },
  contextBar: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 16px",
    background: "#F0F9FF",
    border: "1px solid #BAE6FD",
    borderRadius: 10,
    marginBottom: 20,
    flexWrap: "wrap" as const,
  },
  contextLabel: {
    fontSize: "0.78rem",
    color: "#0369A1",
    fontWeight: 600,
  },
  contextChip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    padding: "3px 10px",
    background: "#fff",
    border: "1px solid #BAE6FD",
    borderRadius: 6,
    fontSize: "0.8rem",
    color: "#0C4A6E",
    fontWeight: 500,
  },
  filterRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 16,
    flexWrap: "wrap" as const,
    gap: 12,
  },
  fieldGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 5,
    minWidth: 180,
  },
  label: {
    fontSize: "0.72rem",
    fontWeight: 700,
    color: "#6B7280",
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
  },
  input: {
    height: 38,
    padding: "0 12px",
    border: "1.5px solid #E5E7EB",
    borderRadius: 8,
    fontSize: "0.88rem",
    color: "#111827",
    background: "#FAFAFA",
    outline: "none",
    boxSizing: "border-box" as const,
  },
  resultsCount: {
    fontSize: "0.85rem",
    fontWeight: 600,
    color: "#374151",
    alignSelf: "flex-end",
  },
  divider: {
    height: 1,
    background: "#F3F4F6",
    margin: "16px 0",
  },
  tableWrapper: {
    overflowX: "auto" as const,
    borderRadius: 12,
    border: "1px solid #E5E7EB",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    fontSize: "0.85rem",
  },
  th: {
    padding: "11px 14px",
    textAlign: "left" as const,
    fontSize: "0.7rem",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    color: "#6B7280",
    background: "#F9FAFB",
    borderBottom: "1px solid #E5E7EB",
    whiteSpace: "nowrap" as const,
  },
  td: {
    padding: "12px 14px",
    borderBottom: "1px solid #F3F4F6",
    color: "#374151",
    verticalAlign: "middle" as const,
  },
  errorBox: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    padding: "14px 18px",
    background: "#FEF2F2",
    border: "1px solid #FECACA",
    borderRadius: 10,
    color: "#B91C1C",
    fontSize: "0.88rem",
  },
  emptyBox: {
    textAlign: "center" as const,
    padding: "48px 24px",
    color: "#9CA3AF",
  },
  spinner: {
    width: 16,
    height: 16,
    border: "2px solid rgba(59,130,246,0.2)",
    borderTop: "2px solid #3B82F6",
    borderRadius: "50%",
    animation: "apptSpin 0.7s linear infinite",
    display: "inline-block",
    verticalAlign: "middle",
  },
  pulseRing: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#10B981",
    animation: "apptPulse 2s ease-in-out infinite",
    display: "inline-block",
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

const AppointmentFilter: React.FC = () => {
  // ── Context from session ──────────────────────────────────────────────────
  const [patientName, setPatientName]         = useState<string>("");
  const [organizationName, setOrganizationName] = useState<string>("");
  const [userEmail, setUserEmail]             = useState<string>("");
  const [orgLoading, setOrgLoading]           = useState<boolean>(false);
  const [orgError, setOrgError]               = useState<string>("");

  // ── Appointments state ───────────────────────────────────────────────────
  const [appointments, setAppointments]       = useState<AppointmentResponse[]>([]);
  const [status, setStatus]                   = useState<FetchStatus>("idle");
  const [errorMessage, setErrorMessage]       = useState<string>("");
  const [filterDate, setFilterDate]           = useState<string>("");
  const [lastUpdated, setLastUpdated]         = useState<Date | null>(null);
  const [countdown, setCountdown]             = useState<number>(REFRESH_INTERVAL_MS / 1000);
  const [hoveredRow, setHoveredRow]           = useState<number | null>(null);

  const intervalRef     = useRef<ReturnType<typeof setInterval> | null>(null);
  const countdownRef    = useRef<ReturnType<typeof setInterval> | null>(null);

  // ── Step 1: Read sessionStorage on mount ─────────────────────────────────
  useEffect(() => {
    console.log("🚀 [AppointmentFilter] useEffect mount - lendo sessionStorage");
    const storedName  = sessionStorage.getItem("userName")  ?? "";
    const storedEmail = sessionStorage.getItem("userEmail") ?? "";
    console.log("📦 [sessionStorage] userName:", storedName || "(vazio)");
    console.log("📦 [sessionStorage] userEmail:", storedEmail || "(vazio)");
    setPatientName(storedName);
    setUserEmail(storedEmail);
  }, []);

  // ── Step 2: Fetch organization name when email is ready ───────────────────
  useEffect(() => {
    console.log("🔍 [AppointmentFilter] useEffect email - userEmail:", userEmail);
    if (!userEmail.trim()) {
      console.log("⚠️ [AppointmentFilter] userEmail vazio, abortando fetchOrg");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
      console.log("❌ [AppointmentFilter] Email inválido:", userEmail);
      setOrgError("Email inválido em sessão");
      return;
    }

    const fetchOrg = async () => {
      console.log("🏥 [AppointmentFilter] Iniciando fetchOrg para email:", userEmail);
      setOrgLoading(true);
      setOrgError("");
      try {
        const res = await fetch(`/api/organizations?email=${encodeURIComponent(userEmail)}`);
        console.log("📡 [/api/organizations] Response status:", res.status);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        console.log("✅ [/api/organizations] Response data:", json);
        if (json.success && json.data?.organization_name) {
          console.log("🏥 [AppointmentFilter] Organização definida:", json.data.organization_name);
          setOrganizationName(json.data.organization_name);
        } else {
          console.log("❌ [/api/organizations] Organização não encontrada na resposta");
          setOrgError("Organização não encontrada");
        }
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Falha ao carregar organização";
        console.error("💥 [/api/organizations] Erro:", msg);
        setOrgError(msg);
      } finally {
        setOrgLoading(false);
      }
    };

    const t = setTimeout(fetchOrg, 300);
    return () => clearTimeout(t);
  }, [userEmail]);

  // ── Core fetch usando a API ROUTE do Next.js ────────────────────────────────
  const fetchAppointments = useCallback(async (showLoading = false) => {
    console.log("📋 [fetchAppointments] Chamado com showLoading:", showLoading);
    console.log("📋 [fetchAppointments] patientName:", patientName.trim() || "(vazio)");
    console.log("📋 [fetchAppointments] organizationName:", organizationName.trim() || "(vazio)");

    if (!patientName.trim() || !organizationName.trim()) {
      console.log("⚠️ [fetchAppointments] patientName ou organizationName vazio, abortando");
      return;
    }

    if (showLoading) {
      setStatus("loading");
      setErrorMessage("");
    }

    try {
      // 🔴🔴🔴 AQUI ESTÁ A CHAMADA PARA A API ROUTE DO NEXT.JS 🔴🔴🔴
      const url = `/api/appointments/patient/${encodeURIComponent(patientName.trim())}/${encodeURIComponent(organizationName.trim())}`;
      console.log("🌐 [fetchAppointments] Chamando API Route do Next.js:", url);
      
      const res = await fetch(url, {
        method: "GET",
        headers: { "Accept": "application/json" },
      });
      
      console.log("📡 [API Route] Response status:", res.status);

      if (!res.ok) {
        const error = await res.json();
        console.error("❌ [API Route] Error response:", error);
        throw new Error(error.details || error.error || `HTTP ${res.status}`);
      }

      const data: AppointmentResponse[] = await res.json();
      console.log("✅ [API Route] Dados recebidos:", data);
      console.log("📊 [API Route] Total de agendamentos:", Array.isArray(data) ? data.length : 1);
      
      setAppointments(Array.isArray(data) ? data : [data]);
      setStatus("success");
      setLastUpdated(new Date());
      setCountdown(REFRESH_INTERVAL_MS / 1000);
      console.log("✅ [fetchAppointments] Estado atualizado para success");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Erro desconhecido";
      console.error("💥 [fetchAppointments] Erro:", msg);
      setErrorMessage(msg);
      setStatus("error");
    }
  }, [patientName, organizationName]);

  // ── Step 3: Auto-fetch once both params are ready ─────────────────────────
  useEffect(() => {
    console.log("🔄 [AppointmentFilter] useEffect fetch - patientName:", patientName.trim() || "(vazio)", "| organizationName:", organizationName.trim() || "(vazio)");
    if (!patientName.trim() || !organizationName.trim()) {
      console.log("⏳ [AppointmentFilter] Aguardando patientName e organizationName...");
      return;
    }

    console.log("🚀 [AppointmentFilter] Ambos prontos! Iniciando fetchAppointments...");
    // Initial fetch
    fetchAppointments(true);

    // Auto-refresh interval
    intervalRef.current = setInterval(() => {
      console.log("⏰ [AppointmentFilter] Interval triggered - auto-refresh");
      fetchAppointments(false);
    }, REFRESH_INTERVAL_MS);

    // Countdown ticker
    countdownRef.current = setInterval(() => {
      setCountdown((c) => (c <= 1 ? REFRESH_INTERVAL_MS / 1000 : c - 1));
    }, 1_000);

    return () => {
      console.log("🧹 [AppointmentFilter] Limpando intervals");
      if (intervalRef.current)  clearInterval(intervalRef.current);
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [patientName, organizationName, fetchAppointments]);

  // ── Manual refresh ────────────────────────────────────────────────────────
  const handleRefreshNow = () => {
    console.log("👆 [AppointmentFilter] Refresh manual clicado");
    if (intervalRef.current)  clearInterval(intervalRef.current);
    if (countdownRef.current) clearInterval(countdownRef.current);

    fetchAppointments(true);

    intervalRef.current = setInterval(() => {
      fetchAppointments(false);
    }, REFRESH_INTERVAL_MS);

    countdownRef.current = setInterval(() => {
      setCountdown((c) => (c <= 1 ? REFRESH_INTERVAL_MS / 1000 : c - 1));
    }, 1_000);
  };

  const displayed = filterByDate(appointments, filterDate);

  const isReady = patientName.trim() && organizationName.trim();

  console.log("🎨 [AppointmentFilter] Render - status:", status, "| isReady:", isReady, "| appointments.length:", appointments.length, "| displayed.length:", displayed.length);

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        @keyframes apptSpin  { to { transform: rotate(360deg); } }
        @keyframes apptPulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.75); } }
        .appt-input:focus { border-color: #3B82F6 !important; box-shadow: 0 0 0 3px rgba(59,130,246,0.12) !important; background: #fff !important; }
        .appt-refresh-btn:hover { background: rgba(255,255,255,0.25) !important; }
        .appt-tr:hover td { background: #F9FAFB; }
      `}</style>

      <div style={S.container}>
        <div style={S.card}>
          {/* ── Header ── */}
          <div style={S.header}>
            <div style={S.headerLeft}>
              <div style={S.headerIcon}>🗓</div>
              <div>
                <h2 style={S.headerTitle}>Meus Agendamentos</h2>
                <p style={S.headerSub}>Atualização automática a cada 30 s</p>
              </div>
            </div>

            {isReady && (
              <button
                className="appt-refresh-btn"
                style={S.refreshBadge}
                onClick={handleRefreshNow}
                title="Atualizar agora"
              >
                {status === "loading" ? (
                  <span style={S.spinner} />
                ) : (
                  <span style={S.pulseRing} />
                )}
                {status === "loading"
                  ? "Atualizando..."
                  : `Próxima: ${countdown}s`}
              </button>
            )}
          </div>

          <div style={S.body}>
            {/* ── Context bar ── */}
            {(patientName || organizationName || orgLoading || orgError) && (
              <div style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "9px 14px",
                background: orgError ? "#FEF2F2" : "#F0F9FF",
                border: `1px solid ${orgError ? "#FECACA" : "#BAE6FD"}`,
                borderRadius: 10, marginBottom: 20, flexWrap: "wrap",
              }}>
                {orgLoading ? (
                  <>
                    <span style={S.spinner} />
                    <span style={{ fontSize: "0.8rem", color: "#6B7280" }}>
                      Carregando organização...
                    </span>
                  </>
                ) : orgError ? (
                  <>
                    <span>⚠️</span>
                    <span style={{ fontSize: "0.8rem", color: "#B91C1C" }}>{orgError}</span>
                  </>
                ) : (
                  <>
                    <span style={{ fontSize: "0.78rem", color: "#0369A1", fontWeight: 600 }}>
                      Sessão:
                    </span>
                    {patientName && (
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 4,
                        padding: "2px 10px", background: "#fff",
                        border: "1px solid #BAE6FD", borderRadius: 6,
                        fontSize: "0.8rem", color: "#0C4A6E", fontWeight: 500,
                      }}>
                        👤 {patientName}
                      </span>
                    )}
                    {organizationName && (
                      <span style={{
                        display: "inline-flex", alignItems: "center", gap: 4,
                        padding: "2px 10px", background: "#fff",
                        border: "1px solid #BAE6FD", borderRadius: 6,
                        fontSize: "0.8rem", color: "#0C4A6E", fontWeight: 500,
                      }}>
                        🏥 {organizationName}
                      </span>
                    )}
                    {lastUpdated && (
                      <span style={{ fontSize: "0.75rem", color: "#6B7280", marginLeft: "auto" }}>
                        Última atualização: {lastUpdated.toLocaleTimeString("pt-BR")}
                      </span>
                    )}
                  </>
                )}
              </div>
            )}

            {/* ── Loading (initial) ── */}
            {status === "loading" && appointments.length === 0 && (
              <div style={S.emptyBox}>
                <span style={{ ...S.spinner, width: 28, height: 28, borderWidth: 3 }} />
                <p style={{ margin: "12px 0 0", fontSize: "0.9rem" }}>
                  Carregando agendamentos...
                </p>
              </div>
            )}

            {/* ── Session not ready ── */}
            {!isReady && !orgLoading && status === "idle" && (
              <div style={S.emptyBox}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🔐</div>
                <p style={{ margin: 0, fontWeight: 500 }}>
                  Sessão não identificada
                </p>
                <p style={{ margin: "4px 0 0", fontSize: "0.82rem" }}>
                  Faça login para visualizar seus agendamentos
                </p>
              </div>
            )}

            {/* ── Error ── */}
            {status === "error" && (
              <div style={S.errorBox}>
                <span>⚠️</span>
                <div>
                  <strong>Erro ao buscar agendamentos</strong>
                  <br />
                  <span style={{ opacity: 0.85 }}>{errorMessage}</span>
                </div>
              </div>
            )}

            {/* ── Results ── */}
            {status === "success" && (
              <>
                <div style={S.divider} />

                <div style={S.filterRow}>
                  <div style={S.fieldGroup}>
                    <label style={S.label}>Filtrar por data</label>
                    <input
                      className="appt-input"
                      style={S.input}
                      type="date"
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                    />
                  </div>
                  <span style={S.resultsCount}>
                    {displayed.length > 0
                      ? `${displayed.length} agendamento${displayed.length !== 1 ? "s" : ""}`
                      : "Nenhum resultado para este filtro"}
                  </span>
                </div>

                {displayed.length > 0 ? (
                  <div style={S.tableWrapper}>
                    <table style={S.table}>
                      <thead>
                        <tr>
                          {["Organização","Paciente","Médico","Especialização","Data/Hora","Status","Criado em","Atualizado em"].map((col) => (
                            <th key={col} style={S.th}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {displayed.map((appt, i) => (
                          <tr
                            key={`${appt.date_time}-${i}`}
                            className="appt-tr"
                            onMouseEnter={() => setHoveredRow(i)}
                            onMouseLeave={() => setHoveredRow(null)}
                          >
                            <td style={S.td}>{appt.organization_name}</td>
                            <td style={{ ...S.td, fontWeight: 500 }}>{appt.patient_name}</td>
                            <td style={S.td}>{appt.doctor_name}</td>
                            <td style={S.td}>{appt.specialization}</td>
                            <td style={{ ...S.td, whiteSpace: "nowrap" }}>
                              {formatDateTime(appt.date_time)}
                            </td>
                            <td style={S.td}>
                              <span style={getStatusStyle(appt.status)}>{appt.status}</span>
                            </td>
                            <td style={{ ...S.td, whiteSpace: "nowrap", color: "#9CA3AF", fontSize: "0.78rem" }}>
                              {formatDateTime(appt.created_at)}
                            </td>
                            <td style={{ ...S.td, whiteSpace: "nowrap", color: "#9CA3AF", fontSize: "0.78rem" }}>
                              {formatDateTime(appt.updated_at)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div style={S.emptyBox}>
                    <div style={{ fontSize: 36, marginBottom: 8 }}>📭</div>
                    <p style={{ margin: 0, fontWeight: 500 }}>Nenhum agendamento nesta data</p>
                    <p style={{ margin: "4px 0 0", fontSize: "0.82rem" }}>
                      Tente remover o filtro de data
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AppointmentFilter;