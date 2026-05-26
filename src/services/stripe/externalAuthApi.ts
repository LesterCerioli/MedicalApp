
export async function getExternalStripeAuthTokenApi() {
    const API_URL = process.env.MEDICAL_APP_STRIPEUSA;
    const CLIENT_ID = 'Lts_af7_52021';
    const CLIENT_SECRET = 'K9HP4Sx0j2wN6rT1';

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