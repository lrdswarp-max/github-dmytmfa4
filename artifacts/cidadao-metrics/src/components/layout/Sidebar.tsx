import { Link, useLocation } from "wouter";
import { LayoutDashboard, Building2, Map, MessageSquare, TerminalSquare, FileText, LogOut, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/orgaos", label: "Órgãos e Secretarias", icon: Building2 },
  { href: "/mandato", label: "Avaliação de Mandato", icon: Map },
  { href: "/feedbacks", label: "Feedbacks", icon: MessageSquare },
  { href: "/totens", label: "Monitoramento Totens", icon: TerminalSquare },
  { href: "/relatorios", label: "Relatórios", icon: FileText },
];

export function Sidebar({ className }: { className?: string }) {
  const [location] = useLocation();
  const isMock = import.meta.env.VITE_USE_MOCK_DATA !== 'false';

  const handleLogout = () => {
    localStorage.removeItem("cidadao_auth");
    window.location.href = "/login";
  };

  return (
    <aside className={cn("flex flex-col h-full bg-sidebar border-r border-sidebar-border text-sidebar-foreground", className)}>
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-2 text-sidebar-primary-foreground font-bold text-xl tracking-tight">
          <div className="bg-primary p-1.5 rounded-lg">
            <Activity className="w-5 h-5 text-white" />
          </div>
          CidadãoMetrics
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
              isActive 
                ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm shadow-black/10" 
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
            )}>
              <item.icon className={cn("w-4 h-4", isActive ? "text-primary" : "text-sidebar-foreground/50")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-4">
        <div className={cn(
          "px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2",
          isMock ? "bg-yellow-500/10 text-yellow-500" : "bg-green-500/10 text-green-500"
        )}>
          <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", isMock ? "bg-yellow-500" : "bg-green-500")} />
          Ambiente {isMock ? "MOCK" : "LIVE"}
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-destructive transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Sair do sistema
        </button>
      </div>
    </aside>
  );
}
