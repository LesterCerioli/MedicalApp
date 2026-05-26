import { Header } from "@/components/shared/header/header";
import { Footer } from "@/components/shared/footer/footer";
import StyledComponentsRegistry from "../lib/registry";
import "./globals.css";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Medical App",
  description: "Discover the future of digital healthcare with Medical App, a cutting-edge platform designed for hospitals and clinics to securely manage patient records, streamline medical workflows, and ensure uninterrupted treatment. Built with advanced encryption and compliant with U.S. privacy standards, Medical App enables seamless data sharing between institutions—empowering professionals to deliver high-quality care with speed, safety, and precision.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <StyledComponentsRegistry>
          <Header />
          {children}
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
