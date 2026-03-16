import { useState } from "react";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import { TotemCard } from "@/components/ui/totem-card";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { isToday, parseISO } from "date-fns";

export default function Totens() {
  const { totens, avaliacoes, isLoading } = useDashboardData();
  const [search, setSearch] = useState("");

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1,2,3,4,5,6,7,8].map(i => <SkeletonCard key={i} />)}
      </div>
    );
  }

  const filteredTotens = totens.filter(t => 
    t.codigo.toLowerCase().includes(search.toLowerCase()) || 
    t.localizacao.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Monitoramento de Totens</h1>
          <p className="text-sm text-muted-foreground mt-1">Visão em tempo real dos equipamentos ativos.</p>
        </div>
        
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Buscar totem ou local..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-11 bg-card shadow-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTotens.map(totem => {
          const todayCount = avaliacoes.filter(a => a.totem_id === totem.id && isToday(parseISO(a.created_at))).length;
          return <TotemCard key={totem.id} totem={totem} todayAvaliacoes={todayCount} />;
        })}
      </div>
    </div>
  );
}
