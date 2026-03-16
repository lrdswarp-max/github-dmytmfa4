import { Totem } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { AlertBadge } from "./AlertBadge";
import { MapPin, Building2, Clock, Users } from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { cn } from "@/lib/utils";

interface TotemCardProps {
  totem: Totem;
  todayAvaliacoes: number;
}

export function TotemCard({ totem, todayAvaliacoes }: TotemCardProps) {
  const isOffline = totem.status === 'offline';
  const lastPingDate = parseISO(totem.ultimo_ping);
  const isLongOffline = isOffline && (Date.now() - lastPingDate.getTime() > 2 * 60 * 60 * 1000);

  return (
    <Card className={cn(
      "transition-all duration-200 hover:shadow-md",
      isLongOffline ? "border-red-500/50 shadow-sm shadow-red-500/10 dark:bg-red-950/10" : "border-border"
    )}>
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              {totem.tipo === 'institucional' ? (
                <Building2 className="w-4 h-4 text-blue-600" />
              ) : (
                <MapPin className="w-4 h-4 text-orange-500" />
              )}
              <h3 className="font-bold text-foreground text-base tracking-tight">{totem.codigo}</h3>
            </div>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {totem.localizacao} {totem.zona ? `• Zona ${totem.zona}` : ''}
            </p>
          </div>
          <AlertBadge status={isOffline ? (isLongOffline ? 'error' : 'warning') : 'success'}>
            {isOffline ? 'Offline' : 'Online'}
          </AlertBadge>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-border">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium flex items-center gap-1 mb-1">
              <Users className="w-3 h-3" /> Hoje
            </span>
            <span className="font-semibold text-foreground">{todayAvaliacoes} avaliações</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground font-medium flex items-center gap-1 mb-1">
              <Clock className="w-3 h-3" /> Último ping
            </span>
            <span className="text-sm font-medium text-foreground">
              {formatDistanceToNow(lastPingDate, { addSuffix: true, locale: ptBR })}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
