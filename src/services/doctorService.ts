
import { getExternalCoreToken } from "./externalCoreApi";

export interface Doctor {
  id: string;
  crm_registry: string | null;
  full_name: string;
  specialization: string;
  contact_phone: string;
  organization_name: string;
  internal_id: string;
}

export interface GetDoctorsResponse {
  doctors: Doctor[];
  total: number;
  page: number;
  size: number;
  total_pages: number;
}

export interface GetDoctorsParams {
  organization_name: string;
  specialization?: string;
  page?: number;
  size?: number;
}

export async function getDoctorsByOrganization(
  params: GetDoctorsParams
): Promise<GetDoctorsResponse> {
  const API_URL = process.env.MEDICAL_APP_API003_BASE_URL;

  if (!API_URL) {
    throw new Error("Missing MEDICAL_APP_API003_BASE_URL");
  }

  
  const tokenData = await getExternalCoreToken();
  const jwt = tokenData.token;

  if (!jwt) {
    throw new Error("Failed to obtain JWT from external API");
  }
  
  const encodedOrgName = encodeURIComponent(params.organization_name);
  let url = `${API_URL}/doctors/organization/${encodedOrgName}`;
  
  const queryParams = new URLSearchParams();
  
  if (params.specialization) {
    queryParams.append("specialization", params.specialization);
  }
  
  if (params.page) {
    queryParams.append("page", params.page.toString());
  } else {
    queryParams.append("page", "1");
  }
  
  if (params.size) {
    queryParams.append("size", params.size.toString());
  } else {
    queryParams.append("size", "100");
  }
  
  const queryString = queryParams.toString();
  if (queryString) {
    url += `?${queryString}`;
  }
  
  console.log("🌐 Fetching doctors from:", url);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "token": jwt,
    },
  });

  console.log("📡 Response status:", response.status);

  if (response.status === 401) {
    throw new Error("401 Unauthorized - Invalid or expired token");
  }

  if (response.status === 404) {
    throw new Error(`404 Not Found - No doctors found for organization: ${params.organization_name}`);
  }

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`External API error: ${response.status} - ${text}`);
  }

  const result: GetDoctorsResponse = await response.json();
  console.log(`✅ Found ${result.doctors.length} doctors`);
  
  return result;
}

export async function getAllDoctorsByOrganization(
  organization_name: string
): Promise<Doctor[]> {
  const result = await getDoctorsByOrganization({
    organization_name,
    page: 1,
    size: 100,
  });
  return result.doctors;
}

export async function getDoctorsBySpecialization(
  organization_name: string,
  specialization: string
): Promise<Doctor[]> {
  const result = await getDoctorsByOrganization({
    organization_name,
    specialization,
    page: 1,
    size: 100,
  });
  return result.doctors;
}

export async function getDoctorById(
  organization_name: string,
  doctorId: string
): Promise<Doctor | null> {
  const API_URL = process.env.MEDICAL_APP_API004_BASE_URL;

  if (!API_URL) {
    throw new Error("Missing MEDICAL_APP_API004_BASE_URL");
  }

  const tokenData = await getExternalCoreToken();
  const jwt = tokenData.token;

  if (!jwt) {
    throw new Error("Failed to obtain JWT from external API");
  }

  const encodedOrgName = encodeURIComponent(organization_name);
  const url = `${API_URL}/doctors/organization/${encodedOrgName}/${doctorId}`;

  console.log("🌐 Fetching doctor by ID:", url);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "token": jwt,
    },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`External API error: ${response.status} - ${text}`);
  }

  const doctor: Doctor = await response.json();
  return doctor;
}