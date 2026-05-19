import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  PieChart,
  Pie,
  Legend,
} from 'recharts';

const COLORS = {
  cyan: '#00F5FF',
  amber: '#F59E0B',
  success: '#00FF66',
  accent: '#00E5FF',
  purple: '#A855F7',
  slate: '#1E293B',
  text: '#E2E8F0',
  dim: '#94A3B8',
};


const A11yChartWrapper = ({ title, children, dataTable, data }: { title: string, children: React.ReactNode, dataTable?: React.ReactNode, data?: any[] }) => (
  <div className="w-full h-full relative" role="region" aria-label={title}>
    <div className="sr-only">
      {title} - Data visualization.
      {dataTable}
      {data && (
        <ul>
          {data.map((item, i) => (
            <li key={i}>
              {item.name || item.year}: {item.value || item.budget || item.capacity} {item.desc ? ` - ${item.desc}` : ''}
            </li>
          ))}
        </ul>
      )}
    </div>
    <div aria-hidden="true" className="w-full h-full">
      {children}
    </div>
  </div>
);

const CustomTooltip = ({ active, payload, label, lang }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0A1428] border border-border-theme p-3 rounded-lg shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-xl bg-opacity-95">
        <p className="text-text-sec font-sans text-[10px] mb-2 uppercase tracking-widest border-b border-border-theme pb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <div key={i} className="flex items-center justify-between gap-4 mt-1.5">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full shadow-[0_0_5px_currentColor]" style={{ color: p.color || p.fill, backgroundColor: p.color || p.fill }} />
              <p className="text-text-prim text-[11px] font-medium">{p.name}</p>
            </div>
            <p className="font-sans font-bold text-[12px]" style={{ color: p.color || p.fill }}>
              {p.value}{p.unit || ''}
            </p>
          </div>
        ))}
        {payload[0]?.payload?.desc && (
          <p className="mt-3 text-[9px] text-text-sec leading-tight font-sans italic opacity-70">
            {payload[0].payload.desc}
          </p>
        )}
      </div>
    );
  }
  return null;
};

export type ChartType = 'bar' | 'bar-vertical' | 'line' | 'pie' | 'pie-nested';

export interface ChartSeries {
  dataKey: string;
  name?: string;
  color?: string;
  cellColorKey?: string; // key in data to get color for Cell
  unit?: string;
  strokeWidth?: number;
}

export interface ChartConfig {
  xAxisKey?: string;
  yAxisKey?: string;
  xScale?: 'auto' | 'linear' | 'log';
  domain?: any[];
  showLegend?: boolean;
  yAxisFormatter?: (v: any) => string;
  xAxisFormatter?: (v: any) => string;
  margin?: { top?: number; right?: number; left?: number; bottom?: number };
  barSize?: number;
  hideGrid?: boolean;
}

interface ChartProps {
  type: ChartType;
  data: any[];
  secondaryData?: any[];
  series?: ChartSeries[];
  lang: 'en' | 'uk';
  height?: number;
  config?: ChartConfig;
  title?: string;
}

export const Chart = ({
  type,
  data,
  secondaryData,
  series = [],
  lang,
  height = 300,
  config = {},
  title
}: ChartProps) => {
  const {
    xAxisKey = 'name',
    yAxisKey = 'name', // often used for vertical bar
    xScale = 'auto',
    domain,
    showLegend = false,
    yAxisFormatter,
    xAxisFormatter,
    margin,
    barSize,
    hideGrid = false
  } = config;

  const defaultMargin = type === 'bar-vertical' 
    ? { left: 10, right: 30, top: 10, bottom: 10 } 
    : { top: 20, right: 10, left: 0, bottom: 20 };
  
  const m = margin || defaultMargin;
  const chartTitle = title || (lang === "uk" ? "Графік" : "Chart visualisation");

  const renderTooltip = () => (
    <Tooltip content={<CustomTooltip lang={lang} />} cursor={type === 'line' ? false : { fill: 'transparent' }} />
  );

  const renderCells = (s: ChartSeries) => {
    if (!s.cellColorKey) return null;
    return data.map((entry, index) => (
      <Cell key={`cell-${index}`} fill={entry[s.cellColorKey!]} />
    ));
  };

  const renderContent = () => {
    switch (type) {
      case 'bar-vertical':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={data} layout="vertical" margin={m}>
              <XAxis type="number" scale={xScale} domain={domain} hide />
              <YAxis dataKey={yAxisKey} type="category" width={130} stroke={COLORS.dim} fontSize={10} tick={{ fill: COLORS.dim }} />
              {renderTooltip()}
              {series.map((s, i) => (
                <Bar key={i} name={s.name} dataKey={s.dataKey} radius={[0, 2, 2, 0]} barSize={barSize || 16} fill={s.color} unit={s.unit}>
                  {renderCells(s)}
                </Bar>
              ))}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <BarChart data={data} margin={m}>
              {!hideGrid && <CartesianGrid strokeDasharray="3 3" stroke={COLORS.slate} vertical={false} />}
              <XAxis dataKey={xAxisKey} stroke={COLORS.dim} fontSize={9} tick={{ fill: COLORS.dim }} interval={0} angle={-35} textAnchor="end" dy={15} tickFormatter={xAxisFormatter} />
              <YAxis stroke={COLORS.dim} fontSize={10} tick={{ fill: COLORS.dim }} tickFormatter={yAxisFormatter} domain={domain} />
              {renderTooltip()}
              {showLegend && <Legend verticalAlign="bottom" height={36} iconType="circle" />}
              {series.map((s, i) => (
                <Bar key={i} name={s.name} dataKey={s.dataKey} fill={s.color} radius={[2, 2, 0, 0]} barSize={barSize} unit={s.unit}>
                  {renderCells(s)}
                </Bar>
              ))}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'line':
        return (
          <ResponsiveContainer width="100%" height={height}>
            <LineChart data={data} margin={m}>
              {!hideGrid && <CartesianGrid strokeDasharray="3 3" stroke={COLORS.slate} vertical={false} />}
              <XAxis dataKey={xAxisKey} stroke={COLORS.dim} fontSize={9} tick={{ fill: COLORS.dim }} interval={0} angle={-35} textAnchor="end" dy={15} tickFormatter={xAxisFormatter} />
              <YAxis stroke={COLORS.dim} fontSize={10} tick={{ fill: COLORS.dim }} tickFormatter={yAxisFormatter} domain={domain} />
              {renderTooltip()}
              {showLegend && <Legend verticalAlign="bottom" height={36} iconType="circle" />}
              {series.map((s, i) => (
                <Line
                  key={i}
                  name={s.name}
                  type="monotone"
                  dataKey={s.dataKey}
                  stroke={s.color}
                  strokeWidth={s.strokeWidth || 3}
                  dot={{ r: 4, fill: s.color, strokeWidth: 0 }}
                  activeDot={{ r: 6, stroke: s.color, strokeWidth: 2, fill: '#050A15' }}
                  unit={s.unit}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        );

      case 'pie':
      case 'pie-nested':
        const valueKey = series[0]?.dataKey || 'value';
        const innerValueKey = series.length > 1 ? series[1].dataKey : 'value';
        return (
          <ResponsiveContainer width="100%" height={height}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={type === 'pie-nested' ? 65 : 25}
                outerRadius={type === 'pie-nested' ? 80 : 45}
                paddingAngle={type === 'pie' ? 5 : 0}
                dataKey={valueKey}
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              {type === 'pie-nested' && secondaryData && (
                <Pie data={secondaryData} dataKey={innerValueKey} cx="50%" cy="50%" outerRadius={60} innerRadius={45} stroke="none">
                  {secondaryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              )}
              {renderTooltip()}
            </PieChart>
          </ResponsiveContainer>
        );
      
      default:
        return null;
    }
  };

  return (
    <A11yChartWrapper title={chartTitle} data={data}>
      {renderContent()}
    </A11yChartWrapper>
  );
};
export const PrevalenceChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { name: lang === 'uk' ? 'Депресія' : 'Depression', value: 44.2, color: COLORS.cyan, desc: lang === 'uk' ? 'Переважно жінки 25-45 років' : 'Mostly women 25-45' },
    { name: lang === 'uk' ? 'ПТСР (ризик)' : 'PTSD (at risk)', value: 25, color: COLORS.amber, desc: lang === 'uk' ? 'Зони активних бойових дій' : 'Active combat zones' },
    { name: lang === 'uk' ? 'Тривожність' : 'Anxiety', value: 23.1, color: COLORS.purple, desc: lang === 'uk' ? 'Пов’язано з невизначеністю' : 'Linked to uncertainty' },
    { name: lang === 'uk' ? 'Складний ПТСР' : 'Complex PTSD', value: 8.9, color: COLORS.accent, desc: lang === 'uk' ? 'Потребує тривалої терапії' : 'Requires long-term therapy' },
    { name: lang === 'uk' ? 'Будь-який з 7' : 'Any of 7', value: 36.3, color: COLORS.slate, desc: lang === 'uk' ? 'Загальний показник ризику' : 'Overall risk indicator' },
  ];

  return (
    <Chart
      type="bar-vertical"
      data={data}
      lang={lang}
      series={[{ dataKey: 'value', cellColorKey: 'color', unit: '%' }]}
    />
  );
};

export const FunnelChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { name: lang === 'uk' ? 'Сертифікати' : 'Certificates', value: 96000, color: COLORS.slate, desc: 'mhGAP Online' },
    { name: lang === 'uk' ? 'Первинні лікарі' : 'Primary docs', value: 19000, color: COLORS.cyan, desc: 'Practicing' },
    { name: lang === 'uk' ? 'Очно + супервізія' : 'In-person + sup', value: 700, color: COLORS.accent, desc: 'Advanced training' },
    { name: lang === 'uk' ? 'Заклади НСЗУ' : 'NHSU facilities', value: 1000, color: COLORS.amber, desc: 'Contracted' },
    { name: lang === 'uk' ? 'Практикуючі' : 'Practicing', value: 42, color: COLORS.success, desc: 'Full compliance' },
  ];

  return (
    <Chart
      type="bar-vertical"
      data={data}
      lang={lang}
      config={{ xScale: 'log', domain: [10, 100000] }}
      series={[{ dataKey: 'value', cellColorKey: 'color' }]}
    />
  );
};

export const BudgetSplitChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const outerData = [
    { name: lang === 'uk' ? 'Стаціонар' : 'Inpatient', value: 89, color: COLORS.amber },
    { name: lang === 'uk' ? 'Амбулаторно' : 'Outpatient', value: 11, color: COLORS.success },
  ];
  const innerData = [
    { name: lang === 'uk' ? 'Стаціонар (попит)' : 'Inpatient (demand)', value: 33, color: 'rgba(245,158,11,0.3)' },
    { name: lang === 'uk' ? 'Амбулаторно (попит)' : 'Outpatient (demand)', value: 67, color: 'rgba(0,255,102,0.3)' },
  ];

  return (
    <Chart
      type="pie-nested"
      data={outerData}
      secondaryData={innerData}
      lang={lang}
      series={[{ dataKey: 'value' }, { dataKey: 'value' }]}
    />
  );
};

export const WorkforceChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { name: lang === 'uk' ? 'Психіатри' : 'Psychiatrists', ua: 11.6, eu: 12.9, target: 12.9 },
    { name: lang === 'uk' ? 'Психологи' : 'Psychologists', ua: 1.3, eu: 2.7, target: 6.5 },
    { name: lang === 'uk' ? 'Психотерапевти' : 'Psychotherapists', ua: 0.56, eu: 1.5, target: 3.0 },
  ];

  return (
    <Chart
      type="bar"
      data={data}
      lang={lang}
      config={{ showLegend: true }}
      series={[
        { dataKey: 'ua', name: lang === 'uk' ? 'Україна' : 'Ukraine', color: COLORS.cyan },
        { dataKey: 'eu', name: lang === 'uk' ? 'Сер. ЄС' : 'EU avg', color: COLORS.slate },
        { dataKey: 'target', name: lang === 'uk' ? 'Ціль ВООЗ' : 'WHO Target', color: COLORS.amber }
      ]}
    />
  );
};

export const ReconChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { name: lang === 'uk' ? 'Прямі збитки' : 'Direct damage', value: 1.4, color: COLORS.amber },
    { name: lang === 'uk' ? 'З непрямими' : 'With indirect', value: 6.0, color: COLORS.accent },
    { name: lang === 'uk' ? '+ Розширення' : '+ Expansion', value: 15.1, color: COLORS.purple },
    { name: lang === 'uk' ? 'Загальні збитки' : 'Total health', value: 26, color: COLORS.slate },
  ];

  return (
    <Chart
      type="bar"
      data={data}
      lang={lang}
      height={250}
      config={{
        yAxisFormatter: (v) => `$${v}B`,
        barSize: 32,
        margin: { top: 20, right: 30, left: 10, bottom: 20 }
      }}
      series={[{ dataKey: 'value', cellColorKey: 'color' }]}
    />
  );
};

export const WarImpactChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { name: lang === 'uk' ? 'До війни' : 'Pre-war', psychiatrists: 40.0, social: 17.78 },
    { name: lang === 'uk' ? 'Липень 2022' : 'July 2022', psychiatrists: 33.4, social: 16.5 },
    { name: lang === 'uk' ? 'Квітень 2024' : 'April 2024', psychiatrists: 30.9, social: 14.82 },
  ];

  return (
    <Chart
      type="line"
      data={data}
      lang={lang}
      config={{ showLegend: true }}
      series={[
        { dataKey: 'psychiatrists', name: lang === 'uk' ? 'Психіатри на заклад' : 'Psychiatrists per facility', color: COLORS.amber },
        { dataKey: 'social', name: lang === 'uk' ? 'Соцпрацівники (x0.1)' : 'Social workers (x0.1)', color: COLORS.cyan }
      ]}
    />
  );
};

export const CoordinationChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { name: lang === 'uk' ? 'Київ' : 'Kyiv', active: 1240, capacity: 1500, desc: 'High demand' },
    { name: lang === 'uk' ? 'Харків' : 'Kharkiv', active: 980, capacity: 1100, desc: 'Near frontline' },
    { name: lang === 'uk' ? 'Львів' : 'Lviv', active: 850, capacity: 1200, desc: 'IDP hub' },
    { name: lang === 'uk' ? 'Одеса' : 'Odesa', active: 620, capacity: 800, desc: 'Regional center' },
    { name: lang === 'uk' ? 'Дніпро' : 'Dnipro', active: 740, capacity: 900, desc: 'Logistics hub' },
  ];

  return (
    <Chart
      type="bar"
      data={data}
      lang={lang}
      height={250}
      config={{ margin: { top: 10, right: 10, left: 0, bottom: 20 } }}
      series={[
        { dataKey: 'active', name: lang === 'uk' ? 'Активні кейси' : 'Active Cases', color: COLORS.cyan },
        { dataKey: 'capacity', name: lang === 'uk' ? 'Потужність' : 'Capacity', color: COLORS.slate }
      ]}
    />
  );
};

export const ComplianceChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { month: 'Jan', rate: 68, desc: 'Initial rollout' },
    { month: 'Feb', rate: 72, desc: 'Training phase' },
    { month: 'Mar', rate: 75, desc: 'System update' },
    { month: 'Apr', rate: 82, desc: 'Audit completed' },
    { month: 'May', rate: 88, desc: 'Optimized workflow' },
    { month: 'Jun', rate: 91, desc: 'Target reached' },
  ];

  return (
    <Chart
      type="line"
      data={data}
      lang={lang}
      height={200}
      config={{
        xAxisKey: 'month',
        domain: [0, 100],
        margin: { top: 10, right: 10, left: -20, bottom: 0 }
      }}
      series={[
        { dataKey: 'rate', name: lang === 'uk' ? 'Відповідність' : 'Compliance', color: COLORS.success, unit: '%' }
      ]}
    />
  );
};

export const FinancialChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { name: lang === 'uk' ? 'Персонал' : 'Staff', budget: 450, actual: 420, desc: 'Under budget' },
    { name: lang === 'uk' ? 'Логістика' : 'Logistics', budget: 200, actual: 230, desc: 'Fuel costs' },
    { name: lang === 'uk' ? 'Медикаменти' : 'Meds', budget: 150, actual: 140, desc: 'Stock optimized' },
    { name: lang === 'uk' ? 'Навчання' : 'Training', budget: 100, actual: 95, desc: 'Q2 sessions' },
  ];

  return (
    <Chart
      type="bar"
      data={data}
      lang={lang}
      height={200}
      config={{
        yAxisFormatter: (v) => `$${v}k`,
        margin: { top: 10, right: 10, left: -20, bottom: 0 }
      }}
      series={[
        { dataKey: 'budget', name: lang === 'uk' ? 'Бюджет' : 'Budget', color: COLORS.slate, unit: 'k' },
        { dataKey: 'actual', name: lang === 'uk' ? 'Витрати' : 'Actual', color: COLORS.cyan, unit: 'k' }
      ]}
    />
  );
};

export const SectorPieChart = ({ lang }: { lang: 'en' | 'uk' }) => {
  const data = [
    { name: lang === 'uk' ? 'Державний сектор' : 'Public Sector', value: 45, color: COLORS.cyan },
    { name: lang === 'uk' ? 'Приватна практика' : 'Private Practice', value: 35, color: COLORS.amber },
    { name: lang === 'uk' ? 'НГО / Міжнар.' : 'NGO / Intl', value: 20, color: COLORS.success },
  ];

  return (
    <Chart
      type="pie"
      data={data}
      lang={lang}
      height={120}
      series={[{ dataKey: 'value' }]}
    />
  );
};


