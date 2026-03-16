import { useDashboardData } from "@/hooks/use-dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { SatisfactionGauge } from "@/components/charts/SatisfactionGauge";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { MapPin, ThumbsUp, ThumbsDown } from "lucide-react";
import { format, parseISO } from "date-fns";

export default function Mandato() {
  const { avaliacoes, isLoading } = useDashboardData();

  if (isLoading) return <div className="space-y-6"><SkeletonCard/><SkeletonCard/></div>;

  const mandatoAvals = avaliacoes.filter(a => a.tipo === 'mandato');
  const promotores = mandatoAvals.filter(a => a.nps_categoria === 'promotor').length;
  const aprovação = mandatoAvals.length ? Math.round((promotores / mandatoAvals.length) * 100) : 0;

  // Evolution Data
  const evMap = mandatoAvals.reduce((acc: any, cur) => {
    const d = format(parseISO(cur.created_at), 'dd/MM');
    if (!acc[d]) acc[d] = { date: d, total: 0, prom: 0 };
    acc[d].total++;
    if (cur.nps_categoria === 'promotor') acc[d].prom++;
    return acc;
  }, {});

  const evolutionData = Object.values(evMap).reverse().map((d: any) => ({
    date: d.date,
    Aprovação: Math.round((d.prom / d.total) * 100),
  }));

  // Zones mock stats
  const zonas = [
    { name: 'Centro', val: 72 },
    { name: 'Norte', val: 58 },
    { name: 'Sul', val: 65 },
    { name: 'Leste', val: 49 },
    { name: 'Oeste', val: 68 },
  ];

  // Tags processing
  const posTags = ['bom_atendimento', 'atendimento_cordial', 'boa_estrutura', 'resolucao_problema'];
  const negTags = ['tempo_espera', 'demora', 'falta_vaga', 'sem_resposta', 'infraestrutura'];

  const tagCounts: Record<string, number> = {};
  mandatoAvals.forEach(a => {
    a.tags.forEach(t => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-foreground flex items-center gap-2">
          <MapPin className="w-6 h-6 text-chart-5" /> Avaliação de Mandato
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="flex flex-col items-center justify-center p-8 bg-gradient-to-br from-card to-muted/20 border-chart-5/20 shadow-lg shadow-chart-5/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-chart-5/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
          <h2 className="text-lg font-semibold text-muted-foreground mb-6 z-10">Aprovação Geral</h2>
          <div className="w-48 h-48 z-10">
            <SatisfactionGauge score={aprovação} total={100} />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground/70 z-10 text-center">
            {mandatoAvals.length} avaliações processadas em totens avulsos.
          </p>
        </Card>

        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Evolução Diária</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={evolutionData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dx={-10} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="Aprovação" stroke="hsl(var(--chart-5))" strokeWidth={3} dot={{ r: 4, fill: 'hsl(var(--card))', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {zonas.map(z => (
          <Card key={z.name} className="overflow-hidden hover-elevate">
            <CardContent className="p-4 relative">
              <h3 className="font-bold text-foreground">{z.name}</h3>
              <p className="text-2xl font-black mt-2 mb-3">{z.val}%</p>
              <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full ${z.val >= 60 ? 'bg-chart-2' : z.val >= 50 ? 'bg-chart-3' : 'bg-destructive'}`} 
                  style={{ width: `${z.val}%` }} 
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="bg-green-500/5 pb-4 border-b border-border">
            <CardTitle className="text-base text-green-700 dark:text-green-500 flex items-center gap-2">
              <ThumbsUp className="w-5 h-5" /> Destaques Positivos
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="flex flex-wrap gap-2">
              {posTags.map(tag => {
                const count = tagCounts[tag] || 0;
                if (!count) return null;
                return (
                  <div key={tag} className="flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-3 py-1.5 rounded-lg">
                    <span className="text-sm font-medium text-green-800 dark:text-green-400">{tag.replace('_', ' ')}</span>
                    <span className="bg-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{count}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="bg-red-500/5 pb-4 border-b border-border">
            <CardTitle className="text-base text-red-700 dark:text-red-500 flex items-center gap-2">
              <ThumbsDown className="w-5 h-5" /> Pontos de Atenção
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="flex flex-wrap gap-2">
              {negTags.map(tag => {
                const count = tagCounts[tag] || 0;
                if (!count) return null;
                return (
                  <div key={tag} className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-lg">
                    <span className="text-sm font-medium text-red-800 dark:text-red-400">{tag.replace('_', ' ')}</span>
                    <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{count}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
