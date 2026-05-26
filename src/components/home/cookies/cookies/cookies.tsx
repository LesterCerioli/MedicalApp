"use client";
import { useState, useEffect } from "react";
import * as S from "./styles";

export function Cookies() {
  const [closeModal, setCloseModal] = useState<boolean>(false);

  useEffect(() => {
    // Check in localStorage if the user has already accepted cookies
    const cookiesAccepted = localStorage.getItem("cookiesAccepted");
    if (cookiesAccepted === "true") {
      setCloseModal(true);
    }
  }, []);

  const handleAccept = () => {
    setCloseModal(true);
    localStorage.setItem("cookiesAccepted", "true"); 
  };

  if (!closeModal) {
    return (
      <S.Container>
        <div>
          <h3>This website uses cookies.</h3>
          <p>
            We use cookies to analyze website traffic and optimize your 
            experience on the site. By accepting our use of cookies, 
            your data will be aggregated with the data of all other users. 
          </p>
          <button onClick={handleAccept}>Aceitar</button>
        </div>
      </S.Container>
    );
  }

  return null; // Não renderiza nada se o modal estiver fechado
}

export default Cookies;
