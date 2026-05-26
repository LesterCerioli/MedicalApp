import { getExternalToken } from "./externalApi";

export interface OrganizationByEmailResponse {
  email: string;
  organization_name: string;
  organization_id: string;
}

export interface GetOrganizationResponse {
  status: string;
  data: OrganizationByEmailResponse;
}

export async function getOrganizationByEmail(
  email: string
): Promise<OrganizationByEmailResponse> {
  const API_URL = process.env.MEDICAL_APP_API002_BASE_URL;

  if (!API_URL) {
    throw new Error("Missing MEDICAL_APP_API002_BASE_URL");
  }
  
  const tokenData = await getExternalToken();
  const jwt = tokenData.token;

  if (!jwt) {
    throw new Error("Failed to obtain JWT from external API");
  }
  
  const encodedEmail = encodeURIComponent(email);
  
  // CORRETO: Token no HEADER, não na URL
  const url = `${API_URL}/users/organization/${encodedEmail}`;
  console.log("🌐 Calling URL:", url);
  
  const response = await fetch(url, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "token": jwt  // ← Token no HEADER, conforme o cURL
    }
  });
  
  console.log("📡 Response status:", response.status);

  if (response.status === 401) {
    throw new Error("401 Unauthorized - Invalid or expired token");
  }

  if (response.status === 404) {
    throw new Error(`404 Not Found - No organization found for email: ${email}`);
  }

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`External API error: ${response.status} - ${text}`);
  }
  
  const result: GetOrganizationResponse = await response.json();
  console.log("✅ Response data:", result);
  
  if (result.status !== "success") {
    throw new Error(`API returned error status: ${result.status}`);
  }

  return result.data;
}

export async function getOrganizationNameByEmail(
  email: string
): Promise<string> {
  const data = await getOrganizationByEmail(email);
  return data.organization_name;
}

export async function getOrganizationIdByEmail(
  email: string
): Promise<string> {
  const data = await getOrganizationByEmail(email);
  return data.organization_id;
}