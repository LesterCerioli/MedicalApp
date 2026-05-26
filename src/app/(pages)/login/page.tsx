"use client";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/auth/login/loginForm/loginForm";

const Login: React.FC = () => {
  const router = useRouter();

  const handleLogin = (role: "admin" | "doctor" | "nurse" | "patient" | "corporate") => {
    sessionStorage.setItem("currentRole", role);

    if (role === "nurse") {
      router.push("/infirmary");
    } else if (role === "admin") {
      router.push("/admin");
    } else if (role === "doctor") {
      router.push("/doctor") 

    } else if (role == "patient") {
      router.push("/patient");
    } else {
      router.push("/dashboard");
    }
    
  };

  return <LoginForm onLogin={handleLogin} />;
};

export default Login;
