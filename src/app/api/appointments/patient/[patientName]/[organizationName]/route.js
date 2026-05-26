import { NextResponse } from "next/server";
import { getAppointmentsByPatient } from "@/services/appointmentService";

// =============================================================================
// GET /api/appointments/patient/[patientName]/[organizationName]
// Path params: patientName, organizationName
// =============================================================================

export async function GET(request, { params }) {
  try {
    const { patientName, organizationName } = params;

    if (!patientName || !organizationName) {
      return NextResponse.json(
        { error: "Missing required path params: patientName, organizationName" },
        { status: 400 }
      );
    }

    const result = await getAppointmentsByPatient({
      patient_name: patientName,
      organization_name: organizationName,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return handleError(err);
  }
}

// =============================================================================
// Shared error handler
// =============================================================================

function handleError(err) {
  const message = err.message || "Unknown error";

  if (message.includes("401")) {
    return NextResponse.json(
      { error: "Unauthorized", details: message },
      { status: 401 }
    );
  }

  if (message.includes("404")) {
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