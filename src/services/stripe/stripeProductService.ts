import { getExternalStripeAuthTokenApi } from "./externalAuthApi";

export interface StripeProductCreateRequest {
    name: string;
    description: string;
}

export interface StripeProductResponse {
    id: string;
    stripe_id: string;
    name: string;
    description: string;
    active: boolean;
    type: string;
    created_at: Date;
    updated_at: Date;
}

export async function productCreation(
    products: StripeProductCreateRequest
): Promise<StripeProductResponse> {
    const API_URL = process.env.MEDICAL_APP_STRIPEUSA;
    if (!API_URL) {
        throw new Error("Missing MEDICAL_APP_STRIPEUSA");
    }

    const tokenData = await getExternalStripeAuthTokenApi();
    const jwt = tokenData.token;
    if (!jwt) {
        throw new Error("Failed to obtain JWT from external API");
    }

    
    const requestBody = {
        name: products.name,
        description: products.description
    };

    const response = await fetch(`${API_URL}/stripe/products`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "token": jwt 
        },
        body: JSON.stringify(requestBody)
    });

    
    if (response.status === 401) {
        throw new Error("401 Unauthorized - Invalid or expired token");
    }

    if (response.status === 400) {
        const errorData = await response.json();
        throw new Error(`400 Bad Request: ${JSON.stringify(errorData)}`);
    }

    if (!response.ok) {
        const text = await response.text();
        throw new Error(`External API error: ${response.status} - ${text}`);
    }

    
    const data = await response.json();
    
    
    return {
        ...data,
        created_at: new Date(data.created_at),
        updated_at: new Date(data.updated_at)
    };
}