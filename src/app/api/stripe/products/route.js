import { NextResponse } from "next/server";
import { productCreation } from "@/services/stripe/stripeProductService";

export async function POST(request) {
    try {
        
        const body = await request.json();
        
        
        if (!body.name) {
            return new Response(
                JSON.stringify({ 
                    error: "Missing required field: name",
                    status: 400 
                }),
                {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                }
            );
        }
        
        const product = await productCreation({
            name: body.name,
            description: body.description || "" // Se não fornecido, usa string vazia
        });

        
        return new Response(
            JSON.stringify({
                success: true,
                data: product,
                message: "Product created successfully"
            }),
            {
                status: 201,
                headers: { "Content-Type": "application/json" }
            }
        );

    } catch (error) {
        
        console.error("Error creating Stripe product:", error);
        
        
        if (error.message.includes("401") || error.message.includes("Unauthorized")) {
            return new Response(
                JSON.stringify({ 
                    error: "Authentication failed",
                    message: error.message,
                    status: 401 
                }),
                {
                    status: 401,
                    headers: { "Content-Type": "application/json" }
                }
            );
        }
        
        if (error.message.includes("400") || error.message.includes("Bad Request")) {
            return new Response(
                JSON.stringify({ 
                    error: "Invalid request to Stripe API",
                    message: error.message,
                    status: 400 
                }),
                {
                    status: 400,
                    headers: { "Content-Type": "application/json" }
                }
            );
        }
        
        if (error.message.includes("Missing MEDICAL_APP_STRIPEUSA")) {
            return new Response(
                JSON.stringify({ 
                    error: "Configuration error",
                    message: error.message,
                    status: 500 
                }),
                {
                    status: 500,
                    headers: { "Content-Type": "application/json" }
                }
            );
        }

        
        return new Response(
            JSON.stringify({ 
                error: "Failed to create product",
                message: error.message,
                status: 500 
            }),
            {
                status: 500,
                headers: { "Content-Type": "application/json" }
            }
        );
    }
}