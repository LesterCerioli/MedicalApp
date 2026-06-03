import { NextResponse } from "next/server";
import { getDoctorsByOrganization } from "@/services/doctorService";

export const dynamic = 'force-dynamic';

// =============================================================================
// GET /api/doctors?organization_name=xxx&specialization=xxx&page=1&size=100
// =============================================================================

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    
    const organization_name = searchParams.get("organization_name");
    const specialization = searchParams.get("specialization") ?? undefined;
    const page = searchParams.get("page") ? parseInt(searchParams.get("page")) : 1;
    const size = searchParams.get("size") ? parseInt(searchParams.get("size")) : 100;
    
    if (!organization_name) {
      return NextResponse.json(
        { error: "Missing required query param: organization_name" },
        { status: 400 }
      );
    }

    console.log("📨 Fetching doctors for organization:", organization_name);
    if (specialization) {
      console.log("📨 Filtering by specialization:", specialization);
    }
    
    const result = await getDoctorsByOrganization({
      organization_name,
      specialization,
      page,
      size,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("❌ Error in GET /api/doctors:", err);
    return handleError(err);
  }
}

// =============================================================================
// GET /api/doctors/[id]?organization_name=xxx
// 
// =============================================================================

function handleError(err) {
  const message = err.message || "Unknown error";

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

  return NextResponse.json(
    { error: "Internal Server Error", details: message },
    { status: 500 }
  );
}