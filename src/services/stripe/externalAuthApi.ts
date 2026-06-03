
export async function getExternalStripeAuthTokenApi() {
    const API_URL = process.env.MEDICAL_APP_STRIPEUSA;
    const CLIENT_ID = process.env.CLIENT_ID_1;
    const CLIENT_SECRET = process.env.SECRET_1;

    const response = await fetch(`${API_URL}/auth/token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            client_id: CLIENT_ID,
            client_secret: CLIENT_SECRET
        })
    });
    if (!response.ok) {
        throw new Error("Failed to authenticate with external API");
    }
    return response.json();
}