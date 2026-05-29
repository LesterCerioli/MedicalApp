import { NextResponse } from "next/server";
import { getExternalCoreToken } from "@/services/externalCoreApi";

// =============================================================================
// GET /api/appointments/patient/[patientName]/[organizationName]
// Path params: patientName, organizationName
// =============================================================================

const BASE_URL = process.env.MEDICAL_APP_API003_BASE_URL;

export async function GET(request, { params }) {
  try {
    
    const { patientName, organizationName } = params;
    
    console.log('Params recebidos:', { patientName, organizationName });
    
    
    if (!patientName || !organizationName) {
      return NextResponse.json(
        { error: 'Parâmetros faltando: patientName e organizationName são obrigatórios' },
        { status: 400 }
      );
    }

    
    const decodedPatient = decodeURIComponent(patientName);
    const decodedOrg = decodeURIComponent(organizationName);

    console.log(`Buscando agendamentos para: ${decodedPatient} / ${decodedOrg}`);

    
    const tokenData = await getExternalCoreToken();
    const token = tokenData.token;
    console.log('Token obtido:', token);
    
    
    const externalUrl = `${BASE_URL}/appointments/${encodeURIComponent(decodedPatient)}/${encodeURIComponent(decodedOrg)}`;
    console.log('Chamando URL externa:', externalUrl);
    
    const response = await fetch(externalUrl, {
      method: 'GET',
      headers: {
        'accept': 'application/json',
        'token': token,
      },
    });

    console.log('Resposta da API externa - Status:', response.status);

    
    const data = await response.json();
    console.log('Dados recebidos:', Array.isArray(data) ? `${data.length} itens` : data);
    
    
    if (!response.ok) {
      console.error('Erro na API externa:', response.status, data);
      return NextResponse.json(
        { 
          error: data.details || data.message || `Erro na API externa: ${response.status}`,
          status: response.status
        },
        { status: response.status }
      );
    }

    
    const appointments = Array.isArray(data) ? data : [data];
    
    console.log(`Encontrados ${appointments.length} agendamentos`);
    
    
    return NextResponse.json(appointments, { status: 200 });
    
  } catch (error) {
    console.error('Erro na API route:', error);
    return NextResponse.json(
      { 
        error: 'Erro interno do servidor',
        details: error.message 
      },
      { status: 500 }
    );
  }
}