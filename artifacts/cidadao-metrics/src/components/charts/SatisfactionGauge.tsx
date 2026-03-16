import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from 'recharts';

interface SatisfactionGaugeProps {
  score: number; // -100 to 100 or 0 to 100 depending on metric
  total: number;
}

export function SatisfactionGauge({ score, total }: SatisfactionGaugeProps) {
  // Normalize score to 0-100 for gauge if it's NPS
  const normalizedScore = Math.max(0, Math.min(100, (score + 100) / 2)); 
  
  const data = [
    {
      name: 'NPS',
      value: normalizedScore,
      fill: score > 50 ? 'hsl(var(--chart-2))' : score > 0 ? 'hsl(var(--chart-3))' : 'hsl(var(--chart-4))',
    }
  ];

  return (
    <div className="relative w-full h-full min-h-[100px] flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart 
          cx="50%" 
          cy="100%" 
          innerRadius="70%" 
          outerRadius="100%" 
          barSize={12} 
          data={data}
          startAngle={180}
          endAngle={0}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background={{ fill: 'hsl(var(--muted))' }}
            dataKey="value"
            cornerRadius={10}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center justify-end pb-1">
        <span className="text-2xl font-bold text-foreground leading-none">{score}</span>
        <span className="text-[10px] text-muted-foreground uppercase font-semibold tracking-wider">NPS Score</span>
      </div>
    </div>
  );
}
