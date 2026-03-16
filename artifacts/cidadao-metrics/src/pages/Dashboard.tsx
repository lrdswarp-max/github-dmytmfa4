import { useDashboardData } from "@/hooks/use-dashboard-data";
import { StatCard } from "@/components/ui/stat-card";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { SatisfactionGauge } from "@/components/charts/SatisfactionGauge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { format, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { MessageSquare, Users, ThumbsUp, Building2, MapPin } from "lucide-react";

export default function Dashboard() {
  const { avaliacoes, secretarias, isLoading } = useDashboardData();

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1,2,3,4].map(i => <SkeletonCard key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SkeletonCard className="lg:col-span-2" />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  // Calculate NPS
  const promotores = avaliacoes.filter(a => a.nps_categoria === 'promotor').length;
  const detratores = avaliacoes.filter(a => a.nps_categoria === 'detrator').length;
  const nps = avaliacoes.length ? Math.round(((promotores - detratores) / avaliacoes.length) * 100) : 0;
  
  const percentSatisfacao = avaliacoes.length ? Math.round((promotores / avaliacoes.length) * 100) : 0;

  // Evolution Data
  const evMap = avaliacoes.reduce((acc: any, cur) => {
    const d = format(parseISO(cur.created_at), 'dd/MM');
    if (!acc[d]) acc[d] = { date: d, at_total: 0, at_prom: 0, man_total: 0, man_prom: 0 };
    if (cur.tipo === 'atendimento') {
      acc[d].at_total++;
      if (cur.nps_categoria === 'promotor') acc[d].at_prom++;
    } else {
      acc[d].man_total++;
      if (cur.nps_categoria === 'promotor') acc[d].man_prom++;
    }
    return acc;
  }, {});

  const evolutionData = Object.values(evMap).reverse().map((d: any) => ({
    date: d.date,
    Atendimento: d.at_total ? Math.round((d.at_prom / d.at_total) * 100) : null,
    Mandato: d.man_total ? Math.round((d.man_prom / d.man_total) * 100) : null,
  }));

  // Secretaria Ranking
  const secStats = secretarias.map(sec => {
    const secAvals = avaliacoes.filter(a => {
      if (a.tipo !== 'atendimento') return false;
      const unidade = sec.unidades.find(u => u.id === mockTotens.find(t => t.id === a.totem_id)?.unidade_id);
      return !!unidade;
    });
    const prom = secAvals.filter(a => a.nps_categoria === 'promotor').length;
    return {
      name: sec.nome,
      satisfacao: secAvals.length ? Math.round((prom / secAvals.length) * 100) : 0,
      total: secAvals.length
    };
  }).filter(s => s.total > 0).sort((a, b) => b.satisfacao - a.satisfacao);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="NPS Consolidado"
          value={nps}
          icon={<ThumbsUp className="w-4 h-4 text-primary" />}
          chart={<SatisfactionGauge score={nps} total={100} />}
          className="col-span-1 md:col-span-2 lg:col-span-1"
        />
        <StatCard
          title="Avaliações no Período"
          value={avaliacoes.length.toLocaleString('pt-BR')}
          subtitle="Volume total recebido"
          icon={<MessageSquare className="w-4 h-4 text-blue-500" />}
        />
        <StatCard
          title="% Satisfação (Geral)"
          value={`${percentSatisfacao}%`}
          subtitle="Cidadãos promotores"
          icon={<Users className="w-4 h-4 text-green-500" />}
          trend={{ value: 5.2, isPositive: true }}
        />
        <StatCard
          title="Totens Ativos"
          value={mockTotens.filter(t => t.status === 'online').length}
          subtitle={`de ${mockTotens.length} equipamentos`}
          icon={<Building2 className="w-4 h-4 text-purple-500" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-bold">Evolução da Satisfação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={evolutionData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dx={-10} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))', boxShadow: 'var(--shadow-md)' }}
                    itemStyle={{ fontWeight: 600 }}
                  />
                  <Line type="monotone" dataKey="Atendimento" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
                  <Line type="monotone" dataKey="Mandato" stroke="hsl(var(--chart-5))" strokeWidth={3} dot={false} activeDot={{ r: 6, strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-base font-bold">Ranking de Secretarias</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={secStats.slice(0, 5)} layout="vertical" margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                  <XAxis type="number" hide domain={[0, 100]} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={120} tick={{ fontSize: 11, fill: 'hsl(var(--foreground))', fontWeight: 500 }} />
                  <Tooltip cursor={{ fill: 'hsl(var(--muted))' }} contentStyle={{ borderRadius: '8px' }} />
                  <Bar dataKey="satisfacao" radius={[0, 4, 4, 0]} barSize={24}>
                    {secStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.satisfacao >= 70 ? 'hsl(var(--chart-2))' : entry.satisfacao >= 50 ? 'hsl(var(--chart-3))' : 'hsl(var(--destructive))'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PanelResumo 
          title="Atendimento Institucional" 
          icon={<Building2 className="w-5 h-5 text-primary" />}
          data={avaliacoes.filter(a => a.tipo === 'atendimento')} 
        />
        <PanelResumo 
          title="Avaliação de Mandato" 
          icon={<MapPin className="w-5 h-5 text-chart-5" />}
          data={avaliacoes.filter(a => a.tipo === 'mandato')} 
        />
      </div>
    </div>
  );
}

function PanelResumo({ title, icon, data }: { title: string, icon: React.ReactNode, data: any[] }) {
  const promotores = data.filter(a => a.nps_categoria === 'promotor').length;
  const neutros = data.filter(a => a.nps_categoria === 'neutro').length;
  const detratores = data.filter(a => a.nps_categoria === 'detrator').length;
  const nps = data.length ? Math.round(((promotores - detratores) / data.length) * 100) : 0;

  const pctP = data.length ? Math.round((promotores/data.length)*100) : 0;
  const pctN = data.length ? Math.round((neutros/data.length)*100) : 0;
  const pctD = data.length ? Math.round((detratores/data.length)*100) : 0;

  return (
    <Card className="border-t-4 hover:shadow-md transition-shadow" style={{ borderTopColor: title.includes('Mandato') ? 'hsl(var(--chart-5))' : 'hsl(var(--primary))' }}>
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          {icon}
          <CardTitle className="text-lg font-bold">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-end mb-6">
          <div>
            <p className="text-3xl font-black text-foreground">{data.length}</p>
            <p className="text-sm font-medium text-muted-foreground">avaliações totais</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-foreground">{nps}</p>
            <p className="text-sm font-medium text-muted-foreground">NPS Score</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex h-3 w-full rounded-full overflow-hidden">
            <div style={{ width: `${pctP}%` }} className="bg-chart-2" />
            <div style={{ width: `${pctN}%` }} className="bg-chart-3" />
            <div style={{ width: `${pctD}%` }} className="bg-destructive" />
          </div>
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-chart-2">{pctP}% Positivo</span>
            <span className="text-chart-3">{pctN}% Neutro</span>
            <span className="text-destructive">{pctD}% Negativo</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Needed imports for other components to avoid TS errors
import { mockTotens } from "@/data/mockData";
