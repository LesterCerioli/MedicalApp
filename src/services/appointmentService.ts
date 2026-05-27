import { getExternalCoreToken } from "./externalCoreApi";

export interface CreateAppointmentData {
  organization_name: string;
  patient_name: string;
  doctor_name: string;
  user_email: string;
  specialization: string;
  date_time: string;
  notes?: string;
}

export interface AppointmentResponse {
  organization_name: string;
  patient_name: string;
  doctor_name: string;
  user_email: string;
  specialization: string;
  date_time: string;
  notes?: string;
  status: string;
  created_at: string;
  updated_at: string;
}
export interface GetAppointmentsByPatientNameAndOrganizationNameRequest {
  patient_name: string;
  organization_name: string;
}
export interface GetAppointmentsByPatientNameAndOrganizationNameResponse {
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

export async function createAppointment(
  data: CreateAppointmentData
): Promise<AppointmentResponse> {
  const API_URL = process.env.MEDICAL_APP_API003_BASE_URL;

  if (!API_URL) {
    throw new Error("Missing MEDICAL_APP_API003_BASE_URL");
  }
  
  const tokenData = await getExternalCoreToken();
  const jwt = tokenData.token;

  if (!jwt) {
    throw new Error("Failed to obtain JWT from external API");
  }
  
  const requestBody = {
    token: jwt,
    organization_name: data.organization_name,
    patient_name: data.patient_name,
    doctor_name: data.doctor_name,
    user_email: data.user_email,
    specialization: data.specialization,
    date_time: data.date_time,
    notes: data.notes || "",
  };

  
  const response = await fetch(`${API_URL}/appointments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(requestBody),
  });
  

  if (!response.ok) {
    const errorText = await response.text();
    console.error("❌ Error response:", errorText);
    throw new Error(`Failed to create appointment: ${response.status} - ${errorText}`);
  }

  const result: AppointmentResponse = await response.json();
  
  return result;
}

export async function getAllAppointments(filters?: {
  start_date?: string;
  end_date?: string;
}) {
  const API_URL = process.env.MEDICAL_APP_API004_BASE_URL;

  if (!API_URL) {
    throw new Error("Missing MEDICAL_APP_API004_BASE_URL");
  }
  
  const tokenData = await getExternalCoreToken();
  const jwt = tokenData.token;

  if (!jwt) {
    throw new Error("Failed to obtain JWT from external API");
  }

  let url = `${API_URL}/appointments`;
  if (filters?.start_date || filters?.end_date) {
    const params = new URLSearchParams();
    if (filters.start_date) params.append("start_date", filters.start_date);
    if (filters.end_date) params.append("end_date", filters.end_date);
    url += `?${params.toString()}`;
  }

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "token": jwt,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to fetch appointments: ${response.status} - ${errorText}`);
  }

  return response.json();
}
export async function getAppointmentsByPatient(
  request: GetAppointmentsByPatientNameAndOrganizationNameRequest
): Promise<GetAppointmentsByPatientNameAndOrganizationNameResponse[]> {
  
  const tokenData = await getExternalCoreToken();
  const jwt = tokenData.token;

  if (!jwt) {
    throw new Error("Failed to obtain JWT token from external API");
  }

  // ✅ Usar a mesma env var padrão dos outros métodos
  const baseUrl = process.env.MEDICAL_APP_API003_BASE_URL 
    || process.env.MEDICAL_APP_API003_BASE_URL
    || "https://medical-app-core-python-msc.onrender.com";

  const url = `${baseUrl}/appointments/${encodeURIComponent(request.patient_name)}/${encodeURIComponent(request.organization_name)}`;

  console.log("🌐 Fetching appointments from:", url);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "accept": "application/json",
      "token": jwt,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("❌ API Error:", response.status, errorText);
    throw new Error(`${response.status}: ${errorText}`);
  }

  const data = await response.json();

  // ✅ Normaliza: aceita objeto único ou array
  const appointments = Array.isArray(data) ? data : [data];

  return appointments as GetAppointmentsByPatientNameAndOrganizationNameResponse[];
}