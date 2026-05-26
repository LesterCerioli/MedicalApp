'use client';
import React, { useState } from "react";
import * as S from "./styles";

interface ProductResponse {
  id: string;
  stripe_id: string;
  name: string;
  description: string;
  active: boolean;
  type: string;
  created_at: string;
  updated_at: string;
}

const CreateProducts: React.FC = () => {
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Função para obter o token JWT da API de autenticação
    async function getStripeAuthToken(): Promise<string> {
        const response = await fetch("/api/stripeauth", {
            method: "POST",
        });

        if (!response.ok) {
            throw new Error("Failed to obtain Stripe authentication token");
        }

        const data = await response.json();
        return data.token;
    }

    // Função para criar o produto no Stripe
    async function createStripeProduct(jwt: string): Promise<ProductResponse> {
        const response = await fetch("/api/stripe/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: name,
                description: description,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || data.message || "Failed to create product");
        }

        return data.data;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        
        // Validação básica
        if (!name.trim()) {
            setError("Product name is required");
            return;
        }

        setIsLoading(true);
        console.group("[CreateProducts] Creating product");

        try {
            // Passo 1: Obter o token JWT da API de autenticação
            console.log("Step 1: Getting Stripe auth token...");
            const jwt = await getStripeAuthToken();
            console.log("Token obtained successfully");

            // Passo 2: Criar o produto no Stripe usando o token no header
            console.log("Step 2: Creating product in Stripe...");
            const product = await createStripeProduct(jwt);
            console.log("Product created successfully:", product);

            // Sucesso
            setSuccess(`Product "${product.name}" created successfully!`);
            
            // Limpar o formulário
            setName("");
            setDescription("");
            
        } catch (err) {
            const message = err instanceof Error ? err.message : "Failed to create product. Please try again.";
            console.error("Error:", message);
            setError(message);
        } finally {
            setIsLoading(false);
            console.groupEnd();
        }
    };

    const handleCancel = () => {
        setName("");
        setDescription("");
        setError("");
        setSuccess("");
    };

    return (
        <S.Container>
            <S.FormCard>
                <S.Title>Create New Product</S.Title>
                
                {error && (
                    <div style={{ 
                        color: "#dc2626", 
                        backgroundColor: "#fee2e2", 
                        padding: "0.75rem", 
                        borderRadius: "0.375rem",
                        marginBottom: "1rem",
                        fontSize: "0.875rem"
                    }}>
                        {error}
                    </div>
                )}
                
                {success && (
                    <div style={{ 
                        color: "#059669", 
                        backgroundColor: "#d1fae5", 
                        padding: "0.75rem", 
                        borderRadius: "0.375rem",
                        marginBottom: "1rem",
                        fontSize: "0.875rem"
                    }}>
                        {success}
                    </div>
                )}
                
                <form onSubmit={handleSubmit}>
                    <S.Label htmlFor="prod-name">Product Name</S.Label>
                    <S.Input
                        id="prod-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter Product Name"
                        required
                        disabled={isLoading}
                    />

                    <S.Label htmlFor="prod-desc">Description</S.Label>
                    <S.TextArea
                        id="prod-desc"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Enter detailed product description..."
                        disabled={isLoading}
                    />

                    <S.ButtonContainer>
                        <S.CancelButton 
                            type="button" 
                            onClick={handleCancel}
                            disabled={isLoading}
                        >
                            Cancel
                        </S.CancelButton>
                        <S.SubmitButton 
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? "Creating..." : "Submit"}
                        </S.SubmitButton>
                    </S.ButtonContainer>
                </form>
            </S.FormCard>
        </S.Container>
    );
};

export default CreateProducts;