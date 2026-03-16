import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      localStorage.setItem("cidadao_auth", "true");
      setLocation("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-sidebar">
      {/* Background Image/Gradient Wash */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/login-bg.png`} 
          alt="Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-sidebar via-sidebar/80 to-transparent" />
      </div>

      <Card className="w-full max-w-md relative z-10 border-sidebar-border bg-sidebar-accent/50 backdrop-blur-xl shadow-2xl">
        <CardHeader className="space-y-3 text-center pt-8 pb-4">
          <div className="flex justify-center mb-2">
            <div className="bg-primary p-3 rounded-xl shadow-lg shadow-primary/20">
              <Activity className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-sidebar-primary-foreground tracking-tight">CidadãoMetrics</CardTitle>
          <CardDescription className="text-sidebar-foreground/70 text-base">
            Gestão de avaliações municipais
          </CardDescription>
        </CardHeader>
        <CardContent className="pb-8 px-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="Email corporativo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-sidebar/50 border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/40 focus-visible:ring-primary h-12"
              />
            </div>
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-sidebar/50 border-sidebar-border text-sidebar-foreground placeholder:text-sidebar-foreground/40 focus-visible:ring-primary h-12"
              />
            </div>
            <Button type="submit" className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/25 mt-4">
              Entrar no sistema
            </Button>
          </form>
          
          <div className="mt-6 text-center text-xs text-sidebar-foreground/40 font-medium">
            Módulo interno de uso restrito
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
