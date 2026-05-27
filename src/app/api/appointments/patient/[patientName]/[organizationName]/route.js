import { NextResponse } from "next/server";

// =============================================================================
// GET /api/appointments/patient/[patientName]/[organizationName]
// Path params: patientName, organizationName
// =============================================================================

const CLIENT_ID = process.env.MEDICAL_APP_CORE_CLIENT_ID;
const CLIENT_SECRET = process.env.MEDICAL_APP_CORE_SECRET;
// CORRIGIDO: URL correta do token
const TOKEN_URL = 'https://medical-app-core-python-msc.onrender.com/auth/token';
const BASE_URL = 'https://medical-app-core-python-msc.onrender.com';

let cachedToken = null;
let tokenExpiry = null;

async function getValidToken() {
  // Verifica se token existe e não expirou
  if (cachedToken && tokenExpiry && Date.now() < tokenExpiry) {
    console.log('Usando token em cache');
    return cachedToken;
  }

  console.log('Buscando novo token...');
  console.log('TOKEN_URL:', TOKEN_URL);
  console.log('CLIENT_ID:', CLIENT_ID);

  try {
    const response = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
      }),
    });

    console.log('Resposta do token - Status:', response.status);
    
    const data = await response.json();
    console.log('Resposta do token:', data);

    if (!response.ok) {
      throw new Error(`Falha ao obter token: ${response.status} - ${JSON.stringify(data)}`);
    }

    if (!data.token) {
      throw new Error(`Token não encontrado na resposta: ${JSON.stringify(data)}`);
    }

    cachedToken = data.token;
    const expiresAt = new Date(data.expires_at).getTime();
    tokenExpiry = expiresAt - 5000; // Expira 5 segundos antes por segurança
    
    console.log('Token obtido com sucesso, expira em:', new Date(expiresAt));
    
    return cachedToken;
  } catch (error) {
    console.error('Erro detalhado ao obter token:', error);
    throw new Error(`Falha ao autenticar: ${error.message}`);
  }
}

export async function GET(request, { params }) {
  try {
    // Extrai os parâmetros da URL
    const { patientName, organizationName } = params;
    
    console.log('Params recebidos:', { patientName, organizationName });
    
    // Valida os parâmetros
    if (!patientName || !organizationName) {
      return NextResponse.json(
        { error: 'Parâmetros faltando: patientName e organizationName são obrigatórios' },
        { status: 400 }
      );
    }

    // Decodifica os parâmetros (caso venham com encoding)
    const decodedPatient = decodeURIComponent(patientName);
    const decodedOrg = decodeURIComponent(organizationName);

    console.log(`Buscando agendamentos para: ${decodedPatient} / ${decodedOrg}`);

    // Obtém token válido
    const token = await getValidToken();
    console.log('Token obtido:', token);
    
    // Faz requisição para API externa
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

    // Obtém os dados da resposta
    const data = await response.json();
    console.log('Dados recebidos:', Array.isArray(data) ? `${data.length} itens` : data);
    
    // Verifica se a resposta da API externa foi bem sucedida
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

    // Garante que sempre retorna um array
    const appointments = Array.isArray(data) ? data : [data];
    
    console.log(`Encontrados ${appointments.length} agendamentos`);
    
    // Retorna os dados com status 200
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