import { useState } from "react";
import { useDashboardData } from "@/hooks/use-dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { mockSecretarias, mockTotens, mockUnidades } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { format, parseISO } from "date-fns";

export default function Feedbacks() {
  const { avaliacoes, isLoading } = useDashboardData();
  const [page, setPage] = useState(1);

  if (isLoading) return <div className="space-y-6"><SkeletonCard/><SkeletonCard/></div>;

  // Radar Data
  const radarData = mockSecretarias.map(sec => {
    const avals = avaliacoes.filter(a => {
      const u = mockUnidades.find(u => u.secretaria_id === sec.id);
      const t = mockTotens.find(t => t.unidade_id === u?.id);
      return a.totem_id === t?.id;
    });
    const prom = avals.filter(a => a.nps_categoria === 'promotor').length;
    return {
      subject: sec.categoria,
      A: avals.length ? Math.round((prom/avals.length)*100) : 0,
      fullMark: 100,
    };
  });

  // Top Motivos Data
  const negTags = ['tempo_espera', 'demora', 'falta_vaga', 'sem_resposta', 'infraestrutura'];
  const tagCounts = negTags.map(tag => {
    return {
      name: tag.replace('_', ' '),
      count: avaliacoes.filter(a => a.nota <= 2 && a.tags.includes(tag)).length
    };
  }).sort((a,b) => b.count - a.count).slice(0, 5);

  // Comments list
  const comments = avaliacoes.filter(a => a.comentario).slice((page-1)*10, page*10);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Análise de Feedbacks</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Satisfação por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: 'hsl(var(--foreground))', fontWeight: 600 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Satisfação" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top 5 Motivos de Insatisfação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tagCounts} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={100} tick={{ fontSize: 11, fontWeight: 500 }} />
                  <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} contentStyle={{ borderRadius: '8px' }} />
                  <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={24}>
                    {tagCounts.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill="hsl(var(--destructive))" fillOpacity={1 - (index * 0.15)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Comentários Abertos</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {comments.map(c => {
              const t = mockTotens.find(t => t.id === c.totem_id);
              const u = mockUnidades.find(u => u.id === t?.unidade_id);
              return (
                <div key={c.id} className="p-6 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Badge variant={c.nota >= 4 ? 'default' : c.nota === 3 ? 'secondary' : 'destructive'} className="font-bold">
                        ★ {c.nota}
                      </Badge>
                      <span className="text-sm font-semibold text-foreground">{t?.tipo === 'mandato' ? 'Totem Avulso' : u?.nome}</span>
                      <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded-full">{t?.localizacao}</span>
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{format(parseISO(c.created_at), "dd/MM/yyyy HH:mm")}</span>
                  </div>
                  <p className="text-base text-foreground/90 font-medium leading-relaxed">"{c.comentario}"</p>
                  <div className="flex gap-2 mt-4">
                    {c.tags.map((t: string) => (
                      <span key={t} className="text-xs px-2.5 py-1 bg-background rounded-full border border-border shadow-sm text-muted-foreground font-medium">
                        {t.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="p-4 border-t border-border flex justify-between items-center bg-muted/20">
            <span className="text-sm text-muted-foreground font-medium">Página {page}</span>
            <div className="flex gap-2">
              <button 
                onClick={() => setPage(p => Math.max(1, p-1))}
                disabled={page === 1}
                className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium hover:bg-muted disabled:opacity-50"
              >
                Anterior
              </button>
              <button 
                onClick={() => setPage(p => p+1)}
                className="px-4 py-2 bg-background border border-border rounded-lg text-sm font-medium hover:bg-muted"
              >
                Próxima
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
