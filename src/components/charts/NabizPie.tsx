import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Card } from '../ui/Card';

export interface NabizPieSlice {
  name: string;
  value: number;
  color: string;
}

interface NabizPieProps {
  title: string;
  data: NabizPieSlice[];
  unit?: string;
}

function CustomTooltip({ active, payload, unit }: any) {
  if (!active || !payload?.length) return null;
  const slice: NabizPieSlice = payload[0].payload;
  return (
    <div className="rounded-lg border border-border bg-surface-alt px-3 py-2 text-xs shadow-lg">
      <p className="font-medium text-text">{slice.name}</p>
      <p className="font-mono text-text-muted">
        {slice.value.toLocaleString('tr-TR')} {unit}
      </p>
    </div>
  );
}

export function NabizPie({ title, data, unit = 'kcal' }: NabizPieProps) {
  const total = data.reduce((sum, slice) => sum + slice.value, 0);
  const hasData = total > 0;

  return (
    <Card className="flex flex-col gap-4">
      <h3 className="font-display text-sm font-semibold text-text">{title}</h3>
      {!hasData ? (
        <p className="py-8 text-center text-sm text-text-muted">Henüz veri yok</p>
      ) : (
        <div className="flex items-center gap-5">
          <div className="relative h-40 w-40 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="68%"
                  outerRadius="100%"
                  paddingAngle={2}
                  stroke="none"
                  animationDuration={700}
                  animationEasing="ease-out"
                >
                  {data.map((slice) => (
                    <Cell key={slice.name} fill={slice.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip unit={unit} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-xl font-semibold text-text">{Math.round(total).toLocaleString('tr-TR')}</span>
              <span className="text-[10px] tracking-wide text-text-muted uppercase">{unit}</span>
            </div>
          </div>
          <ul className="flex min-w-0 flex-1 flex-col gap-2">
            {data.map((slice) => (
              <li key={slice.name} className="flex items-center gap-2 rounded-md px-1.5 py-1 text-xs transition-colors hover:bg-surface-alt">
                <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: slice.color }} />
                <span className="min-w-0 flex-1 truncate text-text-muted">{slice.name}</span>
                <span className="font-mono text-text">{total > 0 ? Math.round((slice.value / total) * 100) : 0}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
