"use client";
import * as S from "./styles";
import Image from "next/image";
import { useState, useEffect } from "react";
import { CgClose } from 'react-icons/cg';
import { usePathname, useRouter } from "next/navigation";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  
  useEffect(() => {
    const role = sessionStorage.getItem("currentRole");
    setCurrentRole(role);
    
    if (!role && ['/infirmary', '/doctors', '/admin'].includes(pathname)) {
      router.push('/login');
    }
  }, [pathname, router]);

  const handleLogout = () => {
    sessionStorage.removeItem("currentRole");
    document.cookie = 'token=; Max-Age=0'; // Limpa o cookie
    router.push('/login');
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <S.Container>
      <S.NavBar className="fixed">
        <S.HamburgerMenu onClick={toggleMenu}>
          <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
          <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
          <div className={`bar ${isMenuOpen ? 'open' : ''}`}></div>
        </S.HamburgerMenu>
        
        <div>
          <Image 
            src='/assets/imagesNavbar/LTS_navbar_logo.png' 
            alt='LTS Logo' 
            width={76} 
            height={43} 
          />
        </div>

        <S.MajorLinksContainer>
          <S.LinksContainer className={isMenuOpen ? 'show-links' : ''}>
            <S.Link href="/">Home</S.Link>
            
            {/* Links condicionais por role */}
            {currentRole === "nurse" && (
              <S.Link href="/infirmary">Infirmary</S.Link>
            )}
            {currentRole === "doctor" && (
              <S.Link href="/doctors">Doctors</S.Link>
            )}
            {currentRole === "admin" && (
              <S.Link href="/admin">Admin</S.Link>
            )}

            {/* Controle de Login/Logout */}
            {!currentRole ? (
              <S.Link href="/login">Login</S.Link>
            ) : (
              <S.Link href="/" onClick={handleLogout}>
                Logout
              </S.Link>
            )}

            {isMenuOpen && (
              <S.CloseButton onClick={toggleMenu}>
                <CgClose />
              </S.CloseButton>
            )}
          </S.LinksContainer>
        </S.MajorLinksContainer>
      </S.NavBar>
    </S.Container>
  );
}