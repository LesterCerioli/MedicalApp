import { NextResponse } from "next/server";
import { createAppointment, getAllAppointments } from "@/services/appointmentService";

// =============================================================================
// POST /api/appointments
// 
// =============================================================================

export async function POST(request) {
  try {
    const body = await request.json();
    
    const {
      organization_name,
      patient_name,
      doctor_name,
      user_email,
      specialization,
      date_time,
      notes,
    } = body;
    

    if (
      !organization_name ||
      !patient_name ||
      !doctor_name ||
      !user_email ||
      !specialization ||
      !date_time
    ) {
      console.log("❌ Missing required fields");
      return NextResponse.json(
        {
          error: "Missing required fields: organization_name, patient_name, doctor_name, user_email, specialization, date_time",
        },
        { status: 400 }
      );
    }
    
    const result = await createAppointment({
      organization_name,
      patient_name,
      doctor_name,
      user_email,
      specialization,
      date_time,
      notes,
    });
    
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("❌ Error in POST /api/appointments:", err);
    return handleError(err);
  }
}

// =============================================================================
// GET /api/appointments
// Query params (optional): start_date, end_date  
// =============================================================================

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);

    const start_date = searchParams.get("start_date") ?? undefined;
    const end_date = searchParams.get("end_date") ?? undefined;

    const result = await getAllAppointments({ start_date, end_date });

    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    console.error("❌ Error in GET /api/appointments:", err);
    return handleError(err);
  }
}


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