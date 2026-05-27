"use client";

import React, { useState, useRef, CSSProperties } from "react";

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

// ─── Helpers ────────────────────────────────────────────────────────────────

function formatDateTime(isoString: string): string {
  const d = new Date(isoString);
  return d.toLocaleString("pt-BR", {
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
  return appointments.filter(
    (a) => formatDateOnly(a.date_time) === filterDate
  );
}

const STATUS_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  scheduled: { bg: "#EFF6FF", text: "#1D4ED8", border: "#BFDBFE" },
  completed: { bg: "#F0FDF4", text: "#15803D", border: "#BBF7D0" },
  cancelled: { bg: "#FEF2F2", text: "#B91C1C", border: "#FECACA" },
  pending:   { bg: "#FFFBEB", text: "#B45309", border: "#FDE68A" },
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
    textTransform: "capitalize" as const,
    backgroundColor: colors.bg,
    color: colors.text,
    border: `1px solid ${colors.border}`,
  };
}

// ─── Inline Styles ───────────────────────────────────────────────────────────

const styles = {
  container: {
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
    maxWidth: 1100,
    margin: "0 auto",
    padding: "32px 24px",
    color: "#111827",
  } as CSSProperties,

  card: {
    background: "#fff",
    borderRadius: 16,
    boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 4px 24px rgba(0,0,0,0.07)",
    overflow: "hidden",
  } as CSSProperties,

  header: {
    padding: "24px 32px 20px",
    borderBottom: "1px solid #F3F4F6",
    background: "linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)",
    display: "flex",
    alignItems: "center",
    gap: 12,
  } as CSSProperties,

  headerIcon: {
    width: 40,
    height: 40,
    background: "rgba(255,255,255,0.15)",
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
  } as CSSProperties,

  headerTitle: {
    margin: 0,
    fontSize: "1.25rem",
    fontWeight: 700,
    color: "#fff",
    letterSpacing: "-0.02em",
  } as CSSProperties,

  headerSub: {
    margin: "2px 0 0",
    fontSize: "0.8rem",
    color: "rgba(255,255,255,0.75)",
  } as CSSProperties,

  body: {
    padding: "28px 32px",
  } as CSSProperties,

  formRow: {
    display: "flex",
    gap: 16,
    alignItems: "flex-end",
    flexWrap: "wrap" as const,
    marginBottom: 4,
  } as CSSProperties,

  fieldGroup: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 6,
    flex: 1,
    minWidth: 180,
  } as CSSProperties,

  label: {
    fontSize: "0.78rem",
    fontWeight: 600,
    color: "#6B7280",
    letterSpacing: "0.05em",
    textTransform: "uppercase" as const,
  } as CSSProperties,

  input: {
    height: 42,
    padding: "0 14px",
    border: "1.5px solid #E5E7EB",
    borderRadius: 10,
    fontSize: "0.9rem",
    color: "#111827",
    background: "#FAFAFA",
    outline: "none",
    transition: "border-color 0.15s, box-shadow 0.15s",
    width: "100%",
    boxSizing: "border-box" as const,
  } as CSSProperties,

  btnPrimary: {
    height: 42,
    padding: "0 22px",
    background: "linear-gradient(135deg, #1E40AF, #3B82F6)",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: "0.88rem",
    fontWeight: 600,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 6,
    whiteSpace: "nowrap" as const,
    boxShadow: "0 2px 8px rgba(59,130,246,0.3)",
    transition: "opacity 0.15s, transform 0.1s",
  } as CSSProperties,

  btnSecondary: {
    height: 42,
    padding: "0 18px",
    background: "#F3F4F6",
    color: "#374151",
    border: "1.5px solid #E5E7EB",
    borderRadius: 10,
    fontSize: "0.88rem",
    fontWeight: 600,
    cursor: "pointer",
    whiteSpace: "nowrap" as const,
    transition: "background 0.15s",
  } as CSSProperties,

  btnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  } as CSSProperties,

  divider: {
    height: 1,
    background: "#F3F4F6",
    margin: "24px 0",
  } as CSSProperties,

  filterRow: {
    display: "flex",
    gap: 16,
    alignItems: "flex-end",
    marginBottom: 20,
  } as CSSProperties,

  resultsMeta: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  } as CSSProperties,

  resultsCount: {
    fontSize: "0.88rem",
    fontWeight: 600,
    color: "#374151",
  } as CSSProperties,

  tableWrapper: {
    overflowX: "auto" as const,
    borderRadius: 12,
    border: "1px solid #E5E7EB",
  } as CSSProperties,

  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    fontSize: "0.85rem",
  } as CSSProperties,

  th: {
    padding: "12px 16px",
    textAlign: "left" as const,
    fontSize: "0.72rem",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    color: "#6B7280",
    background: "#F9FAFB",
    borderBottom: "1px solid #E5E7EB",
    whiteSpace: "nowrap" as const,
  } as CSSProperties,

  td: {
    padding: "13px 16px",
    borderBottom: "1px solid #F3F4F6",
    color: "#374151",
    verticalAlign: "middle" as const,
  } as CSSProperties,

  trHover: {
    background: "#F9FAFB",
  } as CSSProperties,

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
    marginTop: 16,
  } as CSSProperties,

  loadingBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "40px",
    color: "#6B7280",
    fontSize: "0.9rem",
  } as CSSProperties,

  emptyBox: {
    textAlign: "center" as const,
    padding: "48px 24px",
    color: "#9CA3AF",
  } as CSSProperties,

  spinner: {
    width: 18,
    height: 18,
    border: "2px solid rgba(255,255,255,0.3)",
    borderTop: "2px solid #fff",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
    display: "inline-block",
  } as CSSProperties,
};

// ─── Component ───────────────────────────────────────────────────────────────

const AppointmentFilter: React.FC = () => {
  const [patientName, setPatientName]       = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [filterDate, setFilterDate]         = useState("");
  const [appointments, setAppointments]     = useState<AppointmentResponse[]>([]);
  const [status, setStatus]                 = useState<FetchStatus>("idle");
  const [errorMessage, setErrorMessage]     = useState("");
  const [hoveredRow, setHoveredRow]         = useState<number | null>(null);

  const cachedTokenRef  = useRef<string | null>(null);
  const tokenExpiryRef  = useRef<number | null>(null);

  // ── Token ────────────────────────────────────────────────────────────────
  const getValidToken = async (): Promise<string> => {
    if (
      cachedTokenRef.current &&
      tokenExpiryRef.current &&
      Date.now() < tokenExpiryRef.current
    ) {
      return cachedTokenRef.current;
    }

    const response = await fetch(
      "https://medical-app-core-python-msc.onrender.com/auth/token",
      {
        method: "POST",
        headers: { "accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          client_id: "lts_a7f_5202l",
          client_secret: "k9Hp4$mQ!2vN6rT1",
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Falha ao obter token: ${response.status}`);
    }

    const data = await response.json();
    cachedTokenRef.current = data.token as string;
    tokenExpiryRef.current = new Date(data.expires_at).getTime() - 5000;

    return cachedTokenRef.current;
  };

  // ── Search ───────────────────────────────────────────────────────────────
  const handleSearch = async () => {
    if (!patientName.trim() || !organizationName.trim()) return;

    setStatus("loading");
    setErrorMessage("");
    setAppointments([]);

    try {
      const token = await getValidToken();

      const url = `https://medical-app-core-python-msc.onrender.com/appointments/${encodeURIComponent(
        patientName.trim()
      )}/${encodeURIComponent(organizationName.trim())}`;

      const response = await fetch(url, {
        headers: { "accept": "application/json", "token": token },
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({ details: response.statusText }));
        throw new Error(body.details || `HTTP ${response.status}`);
      }

      const data: AppointmentResponse[] = await response.json();
      setAppointments(Array.isArray(data) ? data : [data]);
      setStatus("success");
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : "Erro desconhecido");
      setStatus("error");
    }
  };

  const handleClear = () => {
    setPatientName("");
    setOrganizationName("");
    setFilterDate("");
    setAppointments([]);
    setStatus("idle");
    setErrorMessage("");
    // Note: token cache is intentionally kept — it's still valid for reuse
  };

  const displayed = filterByDate(appointments, filterDate);
  const isSearchDisabled =
    status === "loading" || !patientName.trim() || !organizationName.trim();

  // ─── Render ──────────────────────────────────────────────────────────────
  return (
    <>
      {/* Keyframe for spinner */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        .appt-input:focus {
          border-color: #3B82F6 !important;
          box-shadow: 0 0 0 3px rgba(59,130,246,0.12) !important;
          background: #fff !important;
        }
        .appt-btn-primary:hover:not(:disabled) {
          opacity: 0.9;
          transform: translateY(-1px);
        }
        .appt-btn-secondary:hover {
          background: #E5E7EB !important;
        }
      `}</style>

      <div style={styles.container}>
        <div style={styles.card}>
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.headerIcon}>🗓</div>
            <div>
              <h2 style={styles.headerTitle}>Consultar Agendamentos</h2>
              <p style={styles.headerSub}>
                Busque consultas por paciente e organização
              </p>
            </div>
          </div>

          <div style={styles.body}>
            {/* Search Form */}
            <div style={styles.formRow}>
              <div style={styles.fieldGroup}>
                <label style={styles.label}>Paciente</label>
                <input
                  className="appt-input"
                  style={styles.input}
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Ex: Juliana Martinez"
                  onKeyDown={(e) => e.key === "Enter" && !isSearchDisabled && handleSearch()}
                />
              </div>

              <div style={styles.fieldGroup}>
                <label style={styles.label}>Organização</label>
                <input
                  className="appt-input"
                  style={styles.input}
                  type="text"
                  value={organizationName}
                  onChange={(e) => setOrganizationName(e.target.value)}
                  placeholder="Ex: Lucas TechHospital"
                  onKeyDown={(e) => e.key === "Enter" && !isSearchDisabled && handleSearch()}
                />
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button
                  className="appt-btn-primary"
                  style={{
                    ...styles.btnPrimary,
                    ...(isSearchDisabled ? styles.btnDisabled : {}),
                  }}
                  onClick={handleSearch}
                  disabled={isSearchDisabled}
                >
                  {status === "loading" ? (
                    <>
                      <span style={styles.spinner} />
                      Buscando...
                    </>
                  ) : (
                    <>🔍 Buscar</>
                  )}
                </button>

                <button
                  className="appt-btn-secondary"
                  style={styles.btnSecondary}
                  onClick={handleClear}
                >
                  Limpar
                </button>
              </div>
            </div>

            {/* Error */}
            {status === "error" && (
              <div style={styles.errorBox}>
                <span>⚠️</span>
                <div>
                  <strong>Erro ao buscar agendamentos</strong>
                  <br />
                  <span style={{ opacity: 0.85 }}>{errorMessage}</span>
                </div>
              </div>
            )}

            {/* Results */}
            {status === "success" && (
              <>
                <div style={styles.divider} />

                {/* Date filter + meta */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
                  <div style={{ ...styles.fieldGroup, maxWidth: 220, marginBottom: 0 }}>
                    <label style={styles.label}>Filtrar por data</label>
                    <input
                      className="appt-input"
                      style={styles.input}
                      type="date"
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                    />
                  </div>

                  <p style={styles.resultsCount}>
                    {displayed.length > 0
                      ? `${displayed.length} agendamento${displayed.length !== 1 ? "s" : ""} encontrado${displayed.length !== 1 ? "s" : ""}`
                      : "Nenhum agendamento para este filtro"}
                  </p>
                </div>

                {/* Table */}
                {displayed.length > 0 ? (
                  <div style={styles.tableWrapper}>
                    <table style={styles.table}>
                      <thead>
                        <tr>
                          {[
                            "Organização",
                            "Paciente",
                            "Médico",
                            "Especialização",
                            "Data/Hora",
                            "Status",
                            "Criado em",
                            "Atualizado em",
                          ].map((col) => (
                            <th key={col} style={styles.th}>
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {displayed.map((appt, i) => (
                          <tr
                            key={`${appt.date_time}-${i}`}
                            style={hoveredRow === i ? styles.trHover : {}}
                            onMouseEnter={() => setHoveredRow(i)}
                            onMouseLeave={() => setHoveredRow(null)}
                          >
                            <td style={styles.td}>{appt.organization_name}</td>
                            <td style={{ ...styles.td, fontWeight: 500 }}>
                              {appt.patient_name}
                            </td>
                            <td style={styles.td}>{appt.doctor_name}</td>
                            <td style={styles.td}>{appt.specialization}</td>
                            <td style={{ ...styles.td, whiteSpace: "nowrap" }}>
                              {formatDateTime(appt.date_time)}
                            </td>
                            <td style={styles.td}>
                              <span style={getStatusStyle(appt.status)}>
                                {appt.status}
                              </span>
                            </td>
                            <td style={{ ...styles.td, whiteSpace: "nowrap", color: "#9CA3AF", fontSize: "0.8rem" }}>
                              {formatDateTime(appt.created_at)}
                            </td>
                            <td style={{ ...styles.td, whiteSpace: "nowrap", color: "#9CA3AF", fontSize: "0.8rem" }}>
                              {formatDateTime(appt.updated_at)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div style={styles.emptyBox}>
                    <div style={{ fontSize: 36, marginBottom: 8 }}>📭</div>
                    <p style={{ margin: 0, fontWeight: 500 }}>
                      Nenhum agendamento nesta data
                    </p>
                    <p style={{ margin: "4px 0 0", fontSize: "0.82rem" }}>
                      Tente remover o filtro de data
                    </p>
                  </div>
                )}
              </>
            )}

            {/* Idle state hint */}
            {status === "idle" && (
              <div style={{ ...styles.emptyBox, paddingTop: 32, paddingBottom: 32 }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🔍</div>
                <p style={{ margin: 0, fontSize: "0.88rem" }}>
                  Preencha os campos acima para buscar agendamentos
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default AppointmentFilter;