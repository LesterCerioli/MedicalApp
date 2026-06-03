import { NextResponse } from "next/server";
import { getOrganizationByEmail } from "@/services/userService";

export const dynamic = 'force-dynamic';

export async function GET(request, { params }) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { error: "Missing required query param: email" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Chama o serviço TypeScript (que agora está corrigido)
    const result = await getOrganizationByEmail(email);

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 200 }
    );
  } catch (err) {
    return handleError(err);
  }
}

function handleError(err) {
  const message = err.message || "Unknown error";
  console.error("API Error:", err);

  if (message.includes("401") || message.includes("Unauthorized")) {
    return NextResponse.json(
      { error: "Unauthorized", details: message },
      { status: 401 }
    );
  }

  if (message.includes("404") || message.includes("Not Found")) {
    return NextResponse.json(
      { error: "Not Found", details: message },
      { status: 404 }
    );
  }

  if (message.includes("Missing MEDICAL_APP_API003_BASE_URL")) {
    return NextResponse.json(
      { error: "Configuration Error", details: message },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { error: "Internal Server Error", details: message },
    { status: 500 }
  );
}