// /app/api/appointments/patient/[patientName]/[organizationName]/route.js
import { NextResponse } from "next/server";
import { getExternalCoreToken } from "@/services/externalCoreApi";

export async function GET(request, { params }) {
  try {
    let { patientName, organizationName } = params;
    
    const decodedPatient = decodeURIComponent(patientName);
    const decodedOrg = decodeURIComponent(organizationName);

    console.log(`📋 Buscando agendamentos para: ${decodedPatient} / ${decodedOrg}`);

    // Obter token
    const tokenData = await getExternalCoreToken();
    const jwt = tokenData.token;

    if (!jwt) {
      throw new Error("Failed to obtain JWT token");
    }

    const apiUrl = `https://medical-app-core-python-msc.onrender.com/appointments/${encodeURIComponent(decodedPatient)}/${encodeURIComponent(decodedOrg)}`;
    
    console.log("🌐 Chamando API externa:", apiUrl);
    console.log("🔐 Token (primeiros 30 chars):", jwt.substring(0, 30) + "...");

    let response = null;
    let lastError = null;

    // Tentativa 1: token no header (minúsculo) - O QUE A API ESPERA
    console.log("📡 Tentativa 1: header 'token' (minúsculo)");
    response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "accept": "application/json",
        "token": jwt,
      },
    });
    console.log("📡 Response status:", response.status);
    
    if (response.ok) {
      const data = await response.json();
      const appointments = Array.isArray(data) ? data : [data];
      console.log(`✅ Encontrados ${appointments.length} agendamentos`);
      return NextResponse.json(appointments, { status: 200 });
    }
    
    lastError = response.status;

    // Tentativa 2: Authorization: Bearer
    console.log("📡 Tentativa 2: Authorization: Bearer");
    response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "accept": "application/json",
        "Authorization": `Bearer ${jwt}`,
      },
    });
    console.log("📡 Response status:", response.status);
    
    if (response.ok) {
      const data = await response.json();
      const appointments = Array.isArray(data) ? data : [data];
      console.log(`✅ Encontrados ${appointments.length} agendamentos`);
      return NextResponse.json(appointments, { status: 200 });
    }
    
    lastError = response.status;

    // Tentativa 3: X-API-Key
    console.log("📡 Tentativa 3: X-API-Key");
    response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "accept": "application/json",
        "X-API-Key": jwt,
      },
    });
    console.log("📡 Response status:", response.status);
    
    if (response.ok) {
      const data = await response.json();
      const appointments = Array.isArray(data) ? data : [data];
      console.log(`✅ Encontrados ${appointments.length} agendamentos`);
      return NextResponse.json(appointments, { status: 200 });
    }
    
    lastError = response.status;

    // Se chegou aqui, todas as tentativas falharam
    const errorText = await response.text();
    console.error("❌ API Error:", lastError, errorText);
    throw new Error(`${lastError}: ${errorText}`);
    
  } catch (error) {
    console.error("❌ Erro em GET /api/appointments/patient:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor", details: error.message },
      { status: 500 }
    );
  }
}