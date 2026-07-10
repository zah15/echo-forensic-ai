import {
  BarChart, Bar, XAxis, YAxis, Cell, Tooltip, ResponsiveContainer, LabelList,
} from 'recharts';

export default function FaultChart({ result }) {
  const data = [
    { name: 'Driver',  value: result.fault?.driver  ?? 0, color: 'var(--driver)' },
    { name: 'Vehicle', value: result.fault?.vehicle ?? 0, color: 'var(--vehicle)' },
    { name: 'Road',    value: result.fault?.road    ?? 0, color: 'var(--road)' },
  ];

  return (
    <div className="fault-card">
      <div className="card-title">Fault Attribution</div>
      <ResponsiveContainer width="100%" height={130}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 0, right: 40, left: 10, bottom: 0 }}
        >
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fill: 'var(--text-muted)', fontSize: 11, fontFamily: 'JetBrains Mono' }}
            tickFormatter={v => `${v}%`}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={54}
            tick={{ fill: 'var(--text-muted)', fontSize: 12, fontFamily: 'Inter' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(v) => [`${v}%`, 'Fault']}
            contentStyle={{
              background: 'var(--card)',
              border: '1px solid var(--border-mid)',
              borderRadius: 8,
              fontFamily: 'JetBrains Mono',
              fontSize: 12,
              color: 'var(--text)',
            }}
            cursor={{ fill: 'rgba(255,255,255,0.04)' }}
          />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} maxBarSize={28}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} fillOpacity={0.85} />
            ))}
            <LabelList
              dataKey="value"
              position="right"
              formatter={v => `${v}%`}
              style={{ fill: 'var(--text-muted)', fontSize: 12, fontFamily: 'JetBrains Mono' }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
