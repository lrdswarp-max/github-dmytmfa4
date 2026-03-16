import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Layout } from "./layout/Layout";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [, setLocation] = useLocation();
  const [isChecking, setIsChecking] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("cidadao_auth");
    if (auth === "true") {
      setIsAuthenticated(true);
    } else {
      setLocation("/login");
    }
    setIsChecking(false);
  }, [setLocation]);

  if (isChecking) return null;
  if (!isAuthenticated) return null;

  return <Layout>{children}</Layout>;
}
