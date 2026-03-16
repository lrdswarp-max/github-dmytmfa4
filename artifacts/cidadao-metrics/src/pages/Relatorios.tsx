import { useDashboardData } from "@/hooks/use-dashboard-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Printer, Download } from "lucide-react";
import { mockTotens } from "@/data/mockData";
import { format } from "date-fns";

export default function Relatorios() {
  const { secretarias, avaliacoes } = useDashboardData();

  const handlePrint = () => {
    window.print();
  };

  const secStats = secretarias.map(sec => {
    const secAvals = avaliacoes.filter(a => {
      if (a.tipo !== 'atendimento') return false;
      const unidade = sec.unidades.find(u => u.id === mockTotens.find(t => t.id === a.totem_id)?.unidade_id);
      return !!unidade;
    });
    const prom = secAvals.filter(a => a.nps_categoria === 'promotor').length;
    const det = secAvals.filter(a => a.nps_categoria === 'detrator').length;
    return {
      name: sec.nome,
      satisfacao: secAvals.length ? Math.round((prom / secAvals.length) * 100) : 0,
      nps: secAvals.length ? Math.round(((prom - det) / secAvals.length) * 100) : 0,
      total: secAvals.length
    };
  }).filter(s => s.total > 0).sort((a, b) => b.satisfacao - a.satisfacao);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="flex items-center justify-between no-print">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Relatórios Exportáveis</h1>
        <div className="flex gap-3">
          <Button onClick={handlePrint} className="shadow-md hover:shadow-lg transition-all font-semibold">
            <Printer className="w-4 h-4 mr-2" /> Exportar PDF
          </Button>
        </div>
      </div>

      <div className="bg-card p-8 rounded-xl shadow-sm border border-border print:border-none print:shadow-none print:p-0">
        <div className="text-center mb-8 border-b border-border pb-6">
          <h2 className="text-3xl font-bold text-foreground">Relatório de Satisfação Institucional</h2>
          <p className="text-muted-foreground mt-2">Gerado em {format(new Date(), 'dd/MM/yyyy HH:mm')}</p>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-foreground/20 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              <th className="py-4 px-4">Órgão / Secretaria</th>
              <th className="py-4 px-4 text-right">Volume</th>
              <th className="py-4 px-4 text-center">Índice Satisfação</th>
              <th className="py-4 px-4 text-center">NPS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {secStats.map(sec => (
              <tr key={sec.name} className="hover:bg-muted/30 transition-colors">
                <td className="py-4 px-4 font-semibold text-foreground">{sec.name}</td>
                <td className="py-4 px-4 text-right font-medium">{sec.total}</td>
                <td className="py-4 px-4 text-center">
                  <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${sec.satisfacao >= 70 ? 'bg-green-100 text-green-800' : sec.satisfacao >= 50 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                    {sec.satisfacao}%
                  </span>
                </td>
                <td className="py-4 px-4 text-center font-bold text-foreground">{sec.nps}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-16 text-center mb-8 border-b border-border pb-6">
          <h2 className="text-2xl font-bold text-foreground">Relatório de Mandato (Avulso)</h2>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b-2 border-foreground/20 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              <th className="py-4 px-4">Totem</th>
              <th className="py-4 px-4 text-right">Volume</th>
              <th className="py-4 px-4 text-center">Aprovação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockTotens.filter(t => t.tipo === 'avulso').map(t => {
              const avals = avaliacoes.filter(a => a.totem_id === t.id);
              const prom = avals.filter(a => a.nps_categoria === 'promotor').length;
              const apr = avals.length ? Math.round((prom/avals.length)*100) : 0;
              return (
                <tr key={t.id} className="hover:bg-muted/30 transition-colors">
                  <td className="py-4 px-4 font-semibold text-foreground">{t.localizacao} ({t.zona})</td>
                  <td className="py-4 px-4 text-right font-medium">{avals.length}</td>
                  <td className="py-4 px-4 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${apr >= 60 ? 'bg-chart-2/20 text-chart-2' : 'bg-destructive/20 text-destructive'}`}>
                      {apr}%
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
