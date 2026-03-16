import { useState } from "react";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { format, parseISO } from "date-fns";
import { ArrowUpRight, ArrowDownRight, Minus, AlertTriangle } from "lucide-react";
import { mockTotens } from "@/data/mockData";

export default function Orgaos() {
  const { secretarias, avaliacoes, isLoading } = useDashboardData();
  const [selectedUnidade, setSelectedUnidade] = useState<any | null>(null);

  if (isLoading) return <div className="space-y-4"><SkeletonCard/><SkeletonCard/><SkeletonCard/></div>;

  const handleUnidadeClick = (unidade: any, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedUnidade(unidade);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Órgãos e Secretarias</h1>
      </div>

      <div className="space-y-4">
        {secretarias.map(sec => {
          const secAvals = avaliacoes.filter(a => {
            const unidade = sec.unidades.find(u => u.id === mockTotens.find(t => t.id === a.totem_id)?.unidade_id);
            return !!unidade;
          });
          const prom = secAvals.filter(a => a.nps_categoria === 'promotor').length;
          const sat = secAvals.length ? Math.round((prom / secAvals.length) * 100) : 0;

          return (
            <Accordion key={sec.id} type="single" collapsible className="w-full">
              <AccordionItem value={sec.id} className="border-none">
                <Card className="hover:shadow-md transition-all duration-200">
                  <AccordionTrigger className="px-6 py-4 hover:no-underline [&[data-state=open]]:border-b border-border">
                    <div className="flex items-center justify-between w-full pr-4">
                      <div className="flex items-center gap-4">
                        <span className="font-bold text-lg text-foreground">{sec.nome}</span>
                        <Badge variant="secondary" className="uppercase text-[10px] tracking-wider font-bold">
                          {sec.categoria}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-sm font-medium text-muted-foreground">Satisfação</p>
                          <p className={`text-xl font-bold ${sat >= 70 ? 'text-green-600 dark:text-green-500' : sat >= 50 ? 'text-yellow-600 dark:text-yellow-500' : 'text-destructive'}`}>
                            {sat}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-0 pb-0">
                    <div className="divide-y divide-border">
                      {sec.unidades.map(unidade => {
                        const unAvals = secAvals.filter(a => {
                          const t = mockTotens.find(t => t.id === a.totem_id);
                          return t?.unidade_id === unidade.id;
                        });
                        const uProm = unAvals.filter(a => a.nps_categoria === 'promotor').length;
                        const uSat = unAvals.length ? Math.round((uProm / unAvals.length) * 100) : 0;
                        const isAlert = uSat < 60 && unAvals.length > 0;

                        // Mock trend randomly for visualization
                        const trendVal = Math.floor(Math.random() * 10);
                        const isUp = Math.random() > 0.5;

                        return (
                          <div 
                            key={unidade.id}
                            onClick={(e) => handleUnidadeClick({ ...unidade, sat: uSat, avals: unAvals }, e)}
                            className="flex items-center justify-between px-6 py-4 hover:bg-muted/50 cursor-pointer transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              {isAlert && <AlertTriangle className="w-4 h-4 text-destructive" />}
                              <div>
                                <p className="font-semibold text-foreground text-sm">{unidade.nome}</p>
                                <p className="text-xs text-muted-foreground">{unidade.bairro} • {unidade.zona}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-8">
                              <div className="text-right w-20">
                                <p className="text-xs text-muted-foreground font-medium">Avaliações</p>
                                <p className="font-semibold text-sm">{unAvals.length}</p>
                              </div>
                              <div className="text-right w-20">
                                <p className="text-xs text-muted-foreground font-medium">Índice</p>
                                <div className="flex items-center justify-end gap-1">
                                  <span className={`font-bold ${isAlert ? 'text-destructive' : 'text-foreground'}`}>{uSat}%</span>
                                  {trendVal > 0 ? (
                                    isUp ? <ArrowUpRight className="w-3 h-3 text-green-500" /> : <ArrowDownRight className="w-3 h-3 text-destructive" />
                                  ) : (
                                    <Minus className="w-3 h-3 text-muted-foreground" />
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            </Accordion>
          );
        })}
      </div>

      <UnidadeDrawer 
        unidade={selectedUnidade} 
        open={!!selectedUnidade} 
        onClose={() => setSelectedUnidade(null)} 
      />
    </div>
  );
}

function UnidadeDrawer({ unidade, open, onClose }: { unidade: any, open: boolean, onClose: () => void }) {
  if (!unidade) return null;

  const evMap = unidade.avals.reduce((acc: any, cur: any) => {
    const d = format(parseISO(cur.created_at), 'dd/MM');
    if (!acc[d]) acc[d] = { date: d, total: 0, prom: 0 };
    acc[d].total++;
    if (cur.nps_categoria === 'promotor') acc[d].prom++;
    return acc;
  }, {});

  const data = Object.values(evMap).reverse().map((d: any) => ({
    date: d.date,
    Satisfacao: Math.round((d.prom / d.total) * 100),
  }));

  const badComments = unidade.avals
    .filter((a: any) => a.nota <= 2 && a.comentario)
    .slice(0, 5);

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-md w-full border-l border-border bg-card overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-xl font-bold">{unidade.nome}</SheetTitle>
          <div className="flex gap-2">
            <Badge variant="outline">{unidade.bairro}</Badge>
            <Badge variant={unidade.sat < 60 ? "destructive" : "secondary"}>Satisfação: {unidade.sat}%</Badge>
          </div>
        </SheetHeader>

        <div className="space-y-8">
          <div>
            <h3 className="font-semibold text-sm mb-4 text-foreground">Evolução (30 dias)</h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="Satisfacao" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4 text-foreground flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive" /> Top Feedbacks Negativos
            </h3>
            {badComments.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">Nenhum comentário negativo recente.</p>
            ) : (
              <div className="space-y-3">
                {badComments.map((c: any) => (
                  <div key={c.id} className="p-3 bg-muted/50 rounded-lg border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="destructive" className="text-[10px] px-1.5 h-4">Nota {c.nota}</Badge>
                      <span className="text-xs font-medium text-muted-foreground">{format(parseISO(c.created_at), "dd/MM 'às' HH:mm")}</span>
                    </div>
                    <p className="text-sm text-foreground/90 italic">"{c.comentario}"</p>
                    <div className="mt-2 flex gap-1 flex-wrap">
                      {c.tags.map((t: string) => (
                        <span key={t} className="text-[10px] px-2 py-0.5 bg-background rounded-full border border-border text-muted-foreground">
                          {t.replace('_', ' ')}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
