import React from 'react';
import { motion } from 'motion/react';
import { 
  PrevalenceChart, 
  FunnelChart, 
  BudgetSplitChart, 
  WorkforceChart, 
  ReconChart, 
  WarImpactChart, 
  SectorPieChart,
  CoordinationChart,
  FinancialChart,
  ComplianceChart
} from './Charts';
import { Language } from '../types';
import { cn } from '../lib/utils';
import { Logo } from './Logo';
import { 
  Users, 
  ClipboardCheck, 
  DollarSign, 
  TrendingUp, 
  AlertCircle,
  ChevronRight,
  ShieldCheck,
  Database,
  Zap
} from 'lucide-react';

interface SlideProps {
  lang: Language;
}

export const BriefingSlide = ({ lang }: SlideProps) => (
  <div className="relative flex flex-col items-center justify-center text-center h-full w-full mx-auto px-6 sm:px-10 overflow-hidden"
       role="region" aria-label="Strategic Briefing"
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="relative z-10 w-full max-w-5xl"
    >
      <div className="text-gold font-heading text-[8.5px] lg:text-[10px] font-[700] tracking-[2px] mb-4 uppercase flex items-center justify-center gap-2">
        <span className="w-8 h-px bg-gold/50" />
        {lang === 'uk' ? 'Стратегічний бріфінг · 2025–2026' : 'Strategic Briefing · 2025–2026'}
        <span className="w-8 h-px bg-gold/50" />
      </div>
      <h1 className="text-text-prim text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.1] tracking-tight mb-8">
        <span className="text-gold">Feel Again</span>
        <br/>
        Humanitarian, Development<br className="sm:hidden"/> and Tech. Nexus
      </h1>
      
      <div className="d-card !bg-surface-theme/20 !p-6 border border-border-theme max-w-4xl mx-auto mb-8 shadow-[0_0_30px_rgba(46,196,182,0.1)]">
        <p className="text-teal text-lg sm:text-lg font-bold uppercase leading-relaxed mb-4">
          {lang === 'uk'
             ? 'Трансформація гуманітарного виклику на сталий розвиток сектору MHPSS.'
             : 'Transformation of the humanitarian challenge into sustainable MHPSS sector development.'}
        </p>
        <p className="text-text-sec text-sm sm:text-base font-sans mx-auto max-w-3xl mb-4 font-bold flex items-center justify-center gap-2">
          <Zap size={16} className="text-gold" />
          {lang === 'uk'
             ? 'Цифрове плече для мультиплікації та верифікації ефективності'
             : 'Digital leverage for multiplication and effectiveness verification'}
        </p>
        <div className="h-px w-24 bg-border-theme mx-auto mb-4" />
        <p className="text-text-sec text-[13px] sm:text-sm font-sans mx-auto max-w-3xl">
          {lang === 'uk'
            ? 'Високі витрати на адміністративний тягар та дуплікація звітності для клінічних психологів зводяться до мінімуму завдяки наскрізній інтеграції.'
            : 'High costs on administrative burden and duplication of reporting for clinical psychologists are minimized through end-to-end integration.'}
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 sm:gap-8 max-w-3xl mx-auto items-center mb-8">
        <a href="https://dashboard.feelagain.me" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group cursor-pointer">
          <span className="text-teal-bright font-heading text-3xl sm:text-4xl font-bold group-hover:scale-110 transition-transform">1.2M+</span>
          <span className="text-text-sec text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-1 opacity-70 group-hover:opacity-100 group-hover:text-gold transition-colors">{lang === 'uk' ? 'Сеансів' : 'Sessions'}</span>
        </a>
        <div className="w-px h-8 bg-border-theme" />
        <a href="https://dashboard.feelagain.me" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group cursor-pointer">
          <span className="text-gold font-heading text-3xl sm:text-4xl font-bold group-hover:scale-110 transition-transform">3.5B</span>
          <span className="text-text-sec text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-1 opacity-70 group-hover:opacity-100 group-hover:text-gold transition-colors">{lang === 'uk' ? 'Потреба (UAH)' : 'Need (UAH)'}</span>
        </a>
        <div className="w-px h-8 bg-border-theme" />
        <a href="https://dashboard.feelagain.me" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group cursor-pointer">
          <span className="text-red-bright font-heading text-3xl sm:text-4xl font-bold group-hover:scale-110 transition-transform">12K+</span>
          <span className="text-text-sec text-[10px] sm:text-xs font-bold uppercase tracking-widest mt-1 opacity-70 group-hover:opacity-100 group-hover:text-gold transition-colors">{lang === 'uk' ? 'Фахівців' : 'Specialists'}</span>
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-4 w-full">
        <div className="d-card !bg-surface-theme/20 !p-6 flex flex-col justify-center items-center text-center border-t-2 border-t-teal hover:border-gold transition-colors group">
          <div className="text-teal font-heading text-4xl sm:text-5xl font-bold tracking-tighter mb-2 group-hover:scale-110 transition-transform">ЄСОЗ</div>
          <div className="text-text-prim text-xs sm:text-sm font-bold uppercase tracking-widest">{lang === 'uk' ? 'Єдина база' : 'Unified Base'}</div>
          <div className="text-text-sec text-[10px] sm:text-xs font-sans mt-2">{lang === 'uk' ? 'Синхронізація медичних та гуманітарних реєстрів' : 'Synchronization of medical & humanitarian registries'}</div>
        </div>
        <div className="d-card !bg-surface-theme/20 !p-6 flex flex-col justify-center items-center text-center border-t-2 border-t-gold hover:border-teal transition-colors group">
          <div className="text-gold font-heading text-4xl sm:text-5xl font-bold tracking-tighter mb-2 group-hover:scale-110 transition-transform">WB</div>
          <div className="text-text-prim text-xs sm:text-sm font-bold uppercase tracking-widest">{lang === 'uk' ? 'Стандартизація' : 'Standardization'}</div>
          <div className="text-text-sec text-[10px] sm:text-xs font-sans mt-2">{lang === 'uk' ? 'Відповідність індикаторам Світового банку' : 'Compliance with World Bank indicators'}</div>
        </div>
        <div className="d-card !bg-surface-theme/20 !p-6 flex flex-col justify-center items-center text-center border-t-2 border-t-teal-bright hover:border-gold transition-colors group">
          <div className="text-teal-bright font-heading text-4xl sm:text-5xl font-bold tracking-tighter mb-2 group-hover:scale-110 transition-transform">100%</div>
          <div className="text-text-prim text-xs sm:text-sm font-bold uppercase tracking-widest">{lang === 'uk' ? 'Трекінг' : 'Tracking'}</div>
          <div className="text-text-sec text-[10px] sm:text-xs font-sans mt-2">{lang === 'uk' ? 'Контроль макрофінансування від донора до сесії' : 'Macro-funding control from donor to session'}</div>
        </div>
        <div className="d-card !bg-surface-theme/20 !p-6 flex flex-col justify-center items-center text-center border-t-2 border-t-red-bright hover:border-teal transition-colors group">
          <div className="text-red-bright font-heading text-4xl sm:text-5xl font-bold tracking-tighter mb-2 group-hover:scale-110 transition-transform">Scale</div>
          <div className="text-text-prim text-xs sm:text-sm font-bold uppercase tracking-widest">{lang === 'uk' ? 'Масштаб' : 'Scale'}</div>
          <div className="text-text-sec text-[10px] sm:text-xs font-sans mt-2">{lang === 'uk' ? 'Покриття зростаючої національної потреби' : 'Coverage of growing national need'}</div>
        </div>
      </div>
    </motion.div>
  </div>
);

export const PerfectStormSlide = ({ lang }: SlideProps) => {
  const gaps = [
    {
      id: 'info',
      title: lang === 'uk' ? 'Інформаційний' : 'Informational',
      subtitle: lang === 'uk' ? 'Децентралізований облік' : 'Decentralized tracking',
      desc: lang === 'uk' 
        ? 'Гуманітарні та клінічні дані обліковуються в різних системах, що унеможливлює розрахунок загальної ефективності.'
        : 'Humanitarian and clinical data are tracked in different systems, preventing the calculation of overall effectiveness.',
      src: lang === 'uk'
        ? 'Кожна організація використовує власну систему, відсутній єдиний стандарт інтеграції. (Джерело: OCHA)'
        : 'Each organization uses its own system, lacking a unified integration standard. (Source: OCHA)'
    },
    {
      id: 'finance',
      title: lang === 'uk' ? 'Фінансовий' : 'Financial',
      subtitle: lang === 'uk' ? 'Неінтегровані потоки' : 'Unintegrated flows',
      desc: lang === 'uk'
        ? 'Фінансування відбувається через паралельні канали з різними методологіями розрахунку витрат.'
        : 'Financing occurs through parallel channels with different cost calculation methodologies.',
      src: lang === 'uk'
        ? 'Понад 130 організацій мають власні класифікатори. Адміністративні витрати становлять 12–47%. (Джерело: UHF)'
        : 'Over 130 organizations have their own classifiers. Admin costs are 12–47%. (Source: UHF)'
    },
    {
      id: 'budget',
      title: lang === 'uk' ? 'Бюджетний' : 'Budgetary',
      subtitle: lang === 'uk' ? 'Дисбаланс розподілу' : 'Allocation imbalance',
      desc: lang === 'uk'
        ? 'Більше половини державного фінансування спрямовано на стаціонарну допомогу при переважаючому запиті на амбулаторну.'
        : 'Over half of state funding is directed to inpatient care despite a prevailing demand for outpatient services.',
      src: lang === 'uk'
        ? 'Аналіз бюджету МОЗ 2023–2024. За даними UNFPA (2024), 71% пацієнтів потребують амбулаторної підтримки.'
        : 'MoH 2023-2024 budget analysis. Per UNFPA (2024), 71% of patients need outpatient support.'
    },
    {
      id: 'capacity',
      title: lang === 'uk' ? 'Місткісний' : 'Capacity',
      subtitle: lang === 'uk' ? 'Дефіцит спроможності' : 'Capacity deficit',
      desc: lang === 'uk'
        ? 'Офіційно верифікована система здатна покрити лише близько 8% від загальної національної потреби.'
        : 'The officially verified system can cover only about 8% of the total national need.',
      src: lang === 'uk'
        ? 'Потреба оцінюється у 62.4 млн сеансів. Спроможність офіційного сектору: ~5 млн сеансів/рік.'
        : 'Need estimated at 62.4M sessions. Official sector capacity: ~5M sessions/yr.'
    },
    {
      id: 'humanity',
      title: lang === 'uk' ? 'Гуманітарний' : 'Humanitarian',
      subtitle: lang === 'uk' ? 'Низький рівень локалізації' : 'Low localization index',
      desc: lang === 'uk'
        ? 'Показник прямого фінансування локальних громадських організацій залишається суттєво нижчим за міжнародні цільові орієнтири.'
        : 'Direct funding rate to local NGOs remains significantly below international target benchmarks.',
      src: lang === 'uk'
        ? 'HRP 2024 вказує рівень 1-3% за цільового показника Grand Bargain у 25%.'
        : 'HRP 2024 indicates a 1-3% level against the Grand Bargain target of 25%.'
    },
    {
      id: 'journey',
      title: lang === 'uk' ? 'Маршрутизація' : 'Routing',
      subtitle: lang === 'uk' ? 'Фрагментація маршруту' : 'Path fragmentation',
      desc: lang === 'uk'
        ? 'Відсутня наскрізна система ведення випадків (case management), що призводить до непослідовності надання допомоги.'
        : 'Lack of end-to-end case management system leads to inconsistency in care provision.',
      src: lang === 'uk'
        ? 'За даними UNFPA (2024), 78% маршрутизацій відбувається без формального направлення.'
        : 'According to UNFPA (2024), 78% of transits occur without formal referral.'
    },
    {
      id: 'metric',
      title: lang === 'uk' ? 'Метричний' : 'Metric',
      subtitle: lang === 'uk' ? 'Брак стандартизації' : 'Lack of standardization',
      desc: lang === 'uk'
        ? 'Використання розрізнених методологій вимірювання результатів унеможливлює агрегацію даних на макрорівні.'
        : 'The use of disparate outcome measurement methodologies prevents macro-level data aggregation.',
      src: lang === 'uk'
        ? 'Клінічні шкали впроваджуються непослідовно. Лише 39% програм мають систематичний трекінг (WHO Atlas).'
        : 'Clinical scales are implemented inconsistently. Only 39% of programs have systematic tracking (WHO Atlas).'
    },
    {
      id: 'digital',
      title: lang === 'uk' ? 'Цифровий' : 'Digital',
      subtitle: lang === 'uk' ? 'Розрив баз даних' : 'Database disconnect',
      desc: lang === 'uk'
        ? 'Відсутність API-інтеграції між медичними, соціальними та гуманітарними реєстрами зумовлює подвійне введення даних.'
        : 'Lack of API integration between medical, social, and humanitarian registries causes duplicate data entry.',
      src: lang === 'uk'
        ? 'Фахівці витрачають додатковий час на дублювання звітів через відсутність шлюзів обміну даними.'
        : 'Professionals spend extra time duplicating reports due to the lack of data exchange gateways.'
    },
    {
      id: 'ops',
      title: lang === 'uk' ? 'Операційний' : 'Operational',
      subtitle: lang === 'uk' ? 'Високий адміністративний тягар' : 'High administrative burden',
      desc: lang === 'uk'
        ? 'Високі витрати на адміністративний тягар та дуплікація звітності для клінічних психологів забирають час від пацієнтів.'
        : 'High costs due to administrative burden and duplicated reporting for clinical psychologists take time away from patients.',
      src: lang === 'uk'
        ? 'Фахівці витрачають до 20-30% часу на паперову роботу. (Джерело: WHO)'
        : 'Specialists spend up to 20-30% of their time on paperwork. (Source: WHO)'
    }
  ];

  return (
    <div className="flex flex-col h-full px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto w-full max-w-7xl mx-auto">
      <div className="mb-4 w-full text-center lg:text-left shrink-0">
        <div className="text-teal font-heading text-[10px] sm:text-[12px] font-bold tracking-[0.3em] uppercase flex items-center justify-center lg:justify-start gap-2 mb-2">
          <span className="w-2 h-2 bg-teal rounded-sm" />
          {lang === 'uk' ? 'РОЗДІЛ 01' : 'SECTION 01'}
        </div>
        <h2 className="text-text-prim text-2xl sm:text-4xl font-heading font-bold leading-tight tracking-tight uppercase">
          {lang === 'uk' ? 'Аналіз Системних Розривів' : 'Analysis of Systemic Gaps'}
        </h2>
        <p className="text-text-sec text-sm mt-3 max-w-4xl text-left mx-auto lg:mx-0">
          {lang === 'uk' 
            ? 'Продуктивність системи знижується через наявність структурних обмежень на кількох рівнях. Наведіть курсор для перегляду джерел.'
            : 'System productivity decreases due to structural constraints at multiple levels. Hover to view sources.'}
        </p>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-12">
        {gaps.map((item, i) => (
          <div key={item.id} className="d-card !mb-0 !p-4 group relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10 transition-transform duration-500 group-hover:-translate-y-2">
              <div className="text-gold font-mono text-[10px] font-bold tracking-widest mb-1 opacity-60 uppercase">{String(i+1).padStart(2,'0')} · {item.title}</div>
              <h3 className="text-text-prim text-base font-bold leading-tight mb-2 uppercase">{item.subtitle}</h3>
              <p className="text-text-sec text-sm leading-relaxed font-sans line-clamp-3">{item.desc}</p>
            </div>
            
            {/* Hover overlay with source */}
            <div className="absolute inset-0 bg-surface-theme/95 backdrop-blur border border-teal/40 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-20 flex flex-col justify-center">
              <div className="text-teal font-heading text-[9px] uppercase tracking-widest mb-2 font-bold flex items-center gap-1.5"><AlertCircle size={12} /> {lang==='uk'?'ДЖЕРЕЛА ТА РОЗРАХУНКИ':'SOURCES & CALCS'}</div>
              <p className="text-text-prim text-xs font-sans leading-relaxed">{item.src}</p>
            </div>
            
            <div className="mt-4 flex items-center gap-1.5 text-gold text-[10px] font-mono tracking-widest uppercase opacity-50 group-hover:opacity-0 transition-opacity">
               Наведіть <ChevronRight size={12} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const CostOfInactionSlide = ({ lang }: SlideProps) => (
  <div className="flex flex-col h-full px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto w-full max-w-7xl mx-auto">
    <div className="mb-6 w-full text-center lg:text-left shrink-0">
      <div className="text-red-bright font-heading text-[10px] sm:text-[12px] font-bold tracking-[0.3em] uppercase flex items-center justify-center lg:justify-start gap-2 mb-2">
        <span className="w-2 h-2 bg-red-bright rounded-sm" />
        {lang === 'uk' ? 'РОЗДІЛ 02' : 'SECTION 02'}
      </div>
      <h2 className="text-text-prim text-2xl sm:text-4xl font-heading font-bold leading-tight tracking-tight uppercase">
        {lang === 'uk' ? 'Ціна бездіяльності' : 'Cost of Inaction'}
      </h2>
      <p className="text-text-sec text-sm sm:text-base mt-2 max-w-3xl text-left mx-auto lg:mx-0 font-sans leading-relaxed">
        {lang === 'uk' 
          ? 'Збереження поточного статусу-кво призводить до вимірюваних економічних втрат через відсутність інфраструктури управління результатом.'
          : 'Maintaining the current status quo leads to measurable economic losses due to the lack of outcome management infrastructure.'}
      </p>
    </div>

    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
      <div className="d-card !bg-surface-theme/40 !p-6 flex flex-col justify-start border border-red/20 group hover:border-red transition-colors">
        <div className="text-red font-heading text-4xl sm:text-5xl font-bold mb-2 group-hover:scale-105 transition-transform origin-left drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]">~$8B</div>
        <div className="text-text-prim text-sm font-bold uppercase mb-2 leading-tight">{lang === 'uk' ? 'Макроекономічні втрати' : 'Macroeconomic losses'}</div>
        <div className="text-text-sec text-xs leading-relaxed">{lang === 'uk' ? 'Щорічне зниження ВВП внаслідок абсентеїзму та зниження продуктивності.' : 'Annual GDP decrease due to absenteeism and reduced productivity.'}</div>
      </div>
      
      <div className="d-card !bg-surface-theme/40 !p-6 flex flex-col justify-start border border-gold/20 group hover:border-gold transition-colors">
        <div className="text-gold font-heading text-4xl sm:text-5xl font-bold mb-2 group-hover:scale-105 transition-transform origin-left drop-shadow-[0_0_15px_rgba(200,164,92,0.4)]">$5M/mo</div>
        <div className="text-text-prim text-sm font-bold uppercase mb-2 leading-tight">{lang === 'uk' ? 'Неефективність розподілу' : 'Allocation inefficiency'}</div>
        <div className="text-text-sec text-xs leading-relaxed">{lang === 'uk' ? 'Втрачений гуманітарний потенціал через відсутність верифікації для реінвестування.' : 'Lost humanitarian potential due to lack of verification for reinvestment.'}</div>
      </div>

      <div className="d-card !bg-surface-theme/40 !p-6 flex flex-col justify-start border border-red/20 group hover:border-red transition-colors">
        <div className="text-red-bright font-heading text-4xl sm:text-5xl font-bold mb-2 group-hover:scale-105 transition-transform origin-left drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]">12.5y</div>
        <div className="text-text-prim text-sm font-bold uppercase mb-2 leading-tight">{lang === 'uk' ? 'Часовий розрив' : 'Time gap'}</div>
        <div className="text-text-sec text-xs leading-relaxed">{lang === 'uk' ? 'Прогнозована тривалість покриття критичної потреби за поточної ринкової структури.' : 'Projected duration to cover critical need under current market structure.'}</div>
      </div>

      <div className="d-card !bg-surface-theme/40 !p-6 flex flex-col justify-start border border-teal/20 group hover:border-teal transition-colors">
        <div className="text-teal font-heading text-4xl sm:text-5xl font-bold mb-2 group-hover:scale-105 transition-transform origin-left drop-shadow-[0_0_15px_rgba(46,196,182,0.4)]">0.28%</div>
        <div className="text-text-prim text-sm font-bold uppercase mb-2 leading-tight">{lang === 'uk' ? 'Рівень покриття' : 'Coverage rate'}</div>
        <div className="text-text-sec text-xs leading-relaxed">{lang === 'uk' ? 'Частка клінічної потреби, що задовольняється формалізованими інституціями.' : 'Proportion of clinical need addressed by formalized institutions.'}</div>
      </div>

      <div className="d-card !bg-surface-theme/40 !p-6 flex flex-col justify-start border border-gold/20 group hover:border-gold transition-colors">
        <div className="text-gold font-heading text-4xl sm:text-5xl font-bold mb-2 group-hover:scale-105 transition-transform origin-left drop-shadow-[0_0_15px_rgba(200,164,92,0.4)]">{'>'}50%</div>
        <div className="text-text-prim text-sm font-bold uppercase mb-2 leading-tight">{lang === 'uk' ? 'Бюджетний дисбаланс' : 'Budget imbalance'}</div>
        <div className="text-text-sec text-xs leading-relaxed">{lang === 'uk' ? 'Фінансування стаціонарного сектора при потребі амбулаторної інфраструктури (71%).' : 'Inpatient sector funding despite the need for outpatient infrastructure (71%).'}</div>
      </div>

      <div className="d-card !bg-surface-theme/40 !p-6 flex flex-col justify-start border border-teal-bright/20 group hover:border-teal-bright transition-colors">
        <div className="text-teal-bright font-heading text-4xl sm:text-5xl font-bold mb-2 group-hover:scale-105 transition-transform origin-left drop-shadow-[0_0_15px_rgba(46,196,182,0.4)]">~1%</div>
        <div className="text-text-prim text-sm font-bold uppercase mb-2 leading-tight">{lang === 'uk' ? 'Індекс локалізації' : 'Localization index'}</div>
        <div className="text-text-sec text-xs leading-relaxed">{lang === 'uk' ? 'Рівень прямого доступу національних НГО до міжнародного гуманітарного капіталу.' : 'Level of direct access of national NGOs to intl humanitarian capital.'}</div>
      </div>
    </div>
  </div>
);

export const SolutionSlide = ({ lang }: SlideProps) => (
  <div className="flex flex-col h-full px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto w-full max-w-7xl mx-auto">
    <div className="mb-6 lg:mb-2 w-full text-center lg:text-left shrink-0">
      <div className="text-teal font-heading text-[10px] sm:text-[12px] font-bold tracking-[0.3em] uppercase flex items-center justify-center lg:justify-start gap-2 mb-4">
        <span className="w-2 h-2 bg-teal rounded-sm" />
        {lang === 'uk' ? 'РОЗДІЛ 03 · ІНТЕГРАЦІЯ ІНІЦІАТИВ' : 'SECTION 03 · INTEGRATION OF INITIATIVES'}
      </div>
      <h2 className="text-text-prim text-2xl sm:text-4xl lg:text-5xl font-heading font-bold leading-tight tracking-tight uppercase">
        {lang === 'uk' 
          ? <><span className="text-gold">Архітектура рішення.</span> База інтеграції.</>
          : <><span className="text-gold">Solution Architecture.</span> Integration base.</>}
      </h2>
    </div>

    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-8 items-center w-full min-h-0 relative z-10 mb-4 sm:mb-8 pb-12">
      <div className="flex flex-col justify-center space-y-4 sm:space-y-6 order-2 lg:order-1 h-full py-2 w-full max-w-md mx-auto xl:ml-0">
        <SolutionItem num="01" color="text-teal-bright" text={lang === 'uk' ? 'Цифрова шина інтеграції з НСЗУ' : 'Digital bus for integration with NHSU'} />
        <SolutionItem num="02" color="text-teal-bright" text={lang === 'uk' ? 'Ланцюг доставки допомоги (Aid Chain)' : 'Aid delivery chain'} />
        <SolutionItem num="03" color="text-gold" text={lang === 'uk' ? 'Деперсоналізований реєстр та Diia ID' : 'Depersonalized registry & Diia ID'} />
        <SolutionItem num="04" color="text-teal" text={lang === 'uk' ? 'Авто-звітність та облік ресурсів' : 'Auto-reporting & resource accounting'} />
        <SolutionItem num="05" color="text-red" text={lang === 'uk' ? 'P2P фандрейзинг та співфінансування' : 'P2P fundraising & co-financing'} />
      </div>

      <div className="relative h-[300px] sm:h-[350px] lg:h-[400px] flex items-center justify-center order-1 lg:order-2 w-full mt-4 lg:mt-0">
        <div className="relative w-full max-w-sm translate-y-[40px] lg:translate-y-[60px]" style={{ perspective: '1200px' }}>
           <LayerCard index={3} label="LAYER 4: DEPLOYMENT PHASES" desc={lang === 'uk' ? 'Пілот, масштабування, національний рівень' : 'Pilot, scale, national rollout'} color="border-red hover:border-red" delay={0.3} items={[{id:'05',c:'text-red border-red'}]} />
           <LayerCard index={2} label="LAYER 3: PARTNERSHIP MODELS" desc={lang === 'uk' ? 'Взаємодія з НГО та приватним сектором' : 'NGO and private sector collab.'} color="border-teal hover:border-teal" delay={0.2} items={[{id:'04',c:'text-teal border-teal'}]} />
           <LayerCard index={1} label="LAYER 2: PROJECT PORTFOLIO" desc={lang === 'uk' ? 'Управління грантами та ініціативами' : 'Grants & initiatives management'} color="border-gold hover:border-gold" delay={0.1} items={[{id:'03',c:'text-gold border-gold'}]} />
           <LayerCard index={0} label="LAYER 1: STRATEGIC DIRECTIONS" desc={lang === 'uk' ? 'Національна стратегія та політика' : 'National strategy and policy'} color="border-teal-bright hover:border-teal-bright" delay={0} items={[{id:'01',c:'text-teal-bright border-teal-bright'}, {id:'02',c:'text-teal-bright border-teal-bright'}]} />
        </div>
      </div>
    </div>
  </div>
);

interface SolutionItemProps {
  num: string;
  text: string;
  color?: string;
}
const SolutionItem = ({ num, text, color = 'text-gold' }: SolutionItemProps) => (
  <motion.div 
    initial={{ opacity: 0, x: parseInt(num) > 5 ? 30 : -30, filter: 'blur(4px)' }}
    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
    transition={{ delay: parseInt(num) * 0.15 + 1.2, duration: 0.5, type: 'spring', bounce: 0.2 }}
    className="flex items-center gap-4 d-card !p-2 sm:!p-3 group hover:border-[var(--gold)]/50 transition-colors cursor-default backdrop-blur-md"
  >
    <span className={cn("font-heading text-[14px] sm:text-[16px] font-bold group-hover:scale-110 transition-transform", color)} style={{ textShadow: '0 0 10px currentColor' }}>{num}</span>
    <span className="text-text-sec text-[13px] sm:text-[14px] leading-tight font-sans uppercase tracking-tight">{text}</span>
  </motion.div>
);

interface LayerCardProps {
  index: number;
  label: string;
  desc: string;
  color: string;
  delay: number;
  items?: {id: string, c: string}[];
}
const LayerCard = ({ index, label, desc, color, delay, items }: LayerCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 150, rotateX: 60, rotateZ: -12 }}
    animate={{ opacity: 1, y: index * -65, rotateX: 60, rotateZ: -12 }}
    whileHover={{ scale: 1.05, y: (index * -65) - 15, opacity: 1, rotateX: 50, rotateZ: -8 }}
    transition={{ delay, duration: 0.8, type: "spring" }}
    className={cn("absolute w-[110%] -left-[5%] h-[95px] sm:h-[110px] d-card flex flex-col items-center justify-center !p-2 sm:!p-3 text-center cursor-pointer transition-colors shadow-2xl backdrop-blur-md", color)}
    tabIndex={index}
    aria-label={`${label}: ${desc}`}
    style={{ zIndex: 10 - index }}
  >
    <div className="text-text-prim font-heading text-[12px] sm:text-[14px] font-bold tracking-widest text-center mb-1 drop-shadow-md">{label}</div>
    <div className="text-text-sec text-[9px] sm:text-[10px] font-sans leading-tight max-w-[90%] mb-2">{desc}</div>
    {items && (
      <div className="flex gap-2">
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: parseInt(item.id) * 0.15 + 1.2, duration: 0.5, type: 'spring', bounce: 0.2 }}
            className={cn("w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-surface-theme/50 border flex items-center justify-center text-[9px] sm:text-[10px] font-bold font-heading", item.c)}
            style={{ boxShadow: '0 0 8px currentColor' }}
            aria-hidden="true"
          >
            {item.id}
          </motion.div>
        ))}
      </div>
    )}
  </motion.div>
);

const LoopCell = ({ label, sub, color, arrow }: { label: string, sub: string, color: string, arrow?: boolean }) => (
  <div className={cn("flex-1 p-3 text-center rounded relative", color)}>
    <h5 className="font-sans text-[9px] font-bold tracking-wider mb-1 uppercase">{label}</h5>
    <p className="text-[10px] opacity-70 leading-tight">{sub}</p>
    {arrow && <span className="absolute -right-2 top-1/2 -translate-y-1/2 text-text-sec/50 font-sans text-xs z-10">→</span>}
  </div>
);


export const TheoryOfChangeSlide = ({ lang }: SlideProps) => (
  <div className="flex flex-col h-full px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto w-full max-w-7xl mx-auto">
    <div className="mb-6 w-full text-center lg:text-left shrink-0">
      <div className="text-gold font-heading text-[10px] sm:text-[12px] font-bold tracking-[0.3em] uppercase flex items-center justify-center lg:justify-start gap-2 mb-2">
        <span className="w-2 h-2 bg-gold rounded-sm" />
        {lang === 'uk' ? 'РОЗДІЛ 04' : 'SECTION 04'}
      </div>
      <h2 className="text-text-prim text-2xl sm:text-4xl font-heading font-bold leading-tight tracking-tight uppercase">
        {lang === 'uk' ? 'Теорія змін секторального характеру' : 'Theory of Change of Sectoral Nature'}
        <br/><span className="text-gold text-xl sm:text-3xl">{lang === 'uk' ? 'та національного масштабу' : 'and of national scale'}</span>
      </h2>
      <p className="text-text-sec text-sm sm:text-base mt-2 max-w-3xl text-left mx-auto lg:mx-0 font-sans leading-relaxed">
        {lang === 'uk'
          ? 'Замкнений контур: внесок → послуга → верифікований результат → звіт → новий цикл фінансування. Інфраструктура FEEL AGAIN — це з\'єднувальна тканина між усіма вузлами ланцюжка.'
          : 'Closed loop: contribution → service → verified outcome → report → new funding cycle. The FEEL AGAIN infrastructure is the connective tissue between all nodes of the chain.'}
      </p>
    </div>

    <div className="flex-1 flex flex-col justify-center gap-8 pb-12 w-full">
      <div className="flex gap-2 justify-between items-stretch overflow-x-auto pb-4 snap-x hide-scrollbar">
        <ToCStep num="01" title={lang === 'uk' ? 'Вхід' : 'Input'} desc={lang === 'uk' ? 'Донорські кошти, держбюджет, програми надходять в єдиний цифровий простір.' : 'Donor funds, state budget, programs enter a unified digital space.'} />
        <ToCArrow />
        <ToCStep num="02" title={lang === 'uk' ? 'Матчінг' : 'Matching'} desc={lang === 'uk' ? 'Автоматичний підбір провайдера, програми та бенефіціара на основі потреб.' : 'Automated matching of provider, program, and beneficiary based on needs.'} />
        <ToCArrow />
        <ToCStep num="03" title={lang === 'uk' ? 'Послуга' : 'Service'} desc={lang === 'uk' ? 'Надання сертифікованим провайдером, фіксація у реєстрі, синхронізація з ЄСОЗ.' : 'Provided by a certified provider, recorded in registry, synced with eHealth.'} />
        <ToCArrow />
        <ToCStep num="04" title={lang === 'uk' ? 'Верифікація' : 'Verification'} desc={lang === 'uk' ? 'Вимірювання результату за єдиною методологією.' : 'Measurement of outcome using a unified methodology.'} />
        <ToCArrow />
        <ToCStep num="05" title={lang === 'uk' ? 'Новий цикл' : 'New Cycle'} desc={lang === 'uk' ? 'Доказова база для донорів, держави. Масштабування.' : 'Evidence base for donors, state. Scaling.'} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
        <div className="d-card !bg-surface-theme/30 !p-5 border-l-2 border-l-teal">
          <h4 className="text-teal font-heading text-xs font-bold uppercase tracking-widest mb-2">{lang === 'uk' ? 'Три паралельні шляхи' : 'Three parallel paths'}</h4>
          <p className="text-text-sec text-xs sm:text-sm font-sans leading-relaxed">{lang === 'uk' ? 'Одночасне ведення донора (до результату), провайдера (до виплати) та бенефіціара (до одужання).' : 'Simultaneously guiding the donor (to outcome), provider (to payout), and beneficiary (to recovery).'}</p>
        </div>
        <div className="d-card !bg-surface-theme/30 !p-5 border-l-2 border-l-gold">
          <h4 className="text-gold font-heading text-xs font-bold uppercase tracking-widest mb-2">{lang === 'uk' ? 'Єдина методологія' : 'Unified methodology'}</h4>
          <p className="text-text-sec text-xs sm:text-sm font-sans leading-relaxed">{lang === 'uk' ? 'Уніфіковані клінічні шкали (PHQ-9, GAD-7, PCL-5), фінансові та операційні KPI в одному дашборді.' : 'Integrated clinical scales (PHQ-9, GAD-7, PCL-5), financial and operational KPIs in one dashboard.'}</p>
        </div>
        <div className="d-card !bg-surface-theme/30 !p-5 border-l-2 border-l-teal-bright">
          <h4 className="text-teal-bright font-heading text-xs font-bold uppercase tracking-widest mb-2">{lang === 'uk' ? 'Масштабованість' : 'Scalability'}</h4>
          <p className="text-text-sec text-xs sm:text-sm font-sans leading-relaxed">{lang === 'uk' ? 'White-label архітектура дозволяє підключати нових акторів без перебудови. Легка реплікація.' : 'White-label architecture allows onboarding new actors without rebuilding. Easy replication.'}</p>
        </div>
      </div>
    </div>
  </div>
);

const ToCStep = ({ num, title, desc }: { num: string, title: string, desc: string }) => (
  <div className="min-w-[140px] flex-1 flex flex-col snap-start">
    <div className="text-gold font-mono text-[10px] sm:text-xs font-bold mb-1 opacity-70 border-b border-gold/30 pb-1 inline-block">{num}</div>
    <h3 className="text-text-prim text-sm sm:text-base font-bold uppercase mt-2 mb-2 tracking-tight">{title}</h3>
    <p className="text-text-sec text-[11px] sm:text-xs font-sans leading-relaxed">{desc}</p>
  </div>
);

const ToCArrow = () => (
  <div className="hidden sm:flex flex-col justify-center items-center px-1 text-border-theme shrink-0">
    <ChevronRight size={16} />
  </div>
);

export const WhyNowSlide = ({ lang }: SlideProps) => (
  <div className="flex flex-col h-full px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto w-full max-w-7xl mx-auto items-center justify-center">
    <div className="mb-10 w-full text-center">
      <div className="text-red-bright font-heading text-[10px] sm:text-[12px] font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-2 mb-4">
        <span className="w-2 h-2 bg-red-bright rounded-sm" />
        {lang === 'uk' ? 'РОЗДІЛ 05' : 'SECTION 05'}
      </div>
      <h2 className="text-text-prim text-3xl sm:text-5xl font-heading font-bold leading-tight tracking-tight uppercase max-w-4xl mx-auto">
        {lang === 'uk' ? 'Критична необхідність інтеграції' : 'Critical Need for Integration'}
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
      <div className="d-card !bg-surface-theme/20 !p-8 border border-border-theme flex flex-col justify-center text-center">
        <div className="text-red-bright/20 mb-6 flex justify-center">
          <AlertCircle size={48} />
        </div>
        <h3 className="text-text-prim text-xl font-bold mb-4 uppercase">
          {lang === 'uk' ? 'Індикатори Світового банку' : 'World Bank Indicators'}
        </h3>
        <p className="text-text-sec text-base leading-relaxed font-sans">
          {lang === 'uk'
            ? 'Міжнародні фінансові організації встановлюють жорсткі вимоги до прозорості та клінічної бази. Подальше макро-фінансування залежить від наявності об\'єктивних даних та уніфікованих систем моніторингу.'
            : 'International financial organizations set strict requirements for transparency and clinical base. Further macro-financing depends on the availability of objective data and unified monitoring systems.'}
        </p>
      </div>
      <div className="d-card !bg-surface-theme/20 !p-8 border border-border-theme flex flex-col justify-center text-center">
        <div className="text-teal/20 mb-6 flex justify-center">
          <TrendingUp size={48} />
        </div>
        <h3 className="text-text-prim text-xl font-bold mb-4 uppercase">
          {lang === 'uk' ? 'Трансформація системи фінансування' : 'Transformation of Funding System'}
        </h3>
        <p className="text-text-sec text-base leading-relaxed font-sans">
          {lang === 'uk'
            ? 'Розрізнені гуманітарні та державні ініціативи більше не працюють ефективно. Час об\'єднати їх навколо єдиної ЕСОЗ та верифікації на основі Diia, щоб максимізувати цінність кожного виділеного долара.'
            : 'Disparate humanitarian and state initiatives no longer work efficiently. It is time to unite them around a single eHealth system and Diia-based verification to maximize the value of every allocated dollar.'}
        </p>
      </div>
    </div>
  </div>
);

export const InterestMatrixSlide = ({ lang }: SlideProps) => (
  <div className="flex flex-col h-full px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto w-full max-w-7xl mx-auto">
    <div className="mb-6 w-full text-center lg:text-left shrink-0">
      <div className="text-teal font-heading text-[10px] sm:text-[12px] font-bold tracking-[0.3em] uppercase flex items-center justify-center lg:justify-start gap-2 mb-2">
        <span className="w-2 h-2 bg-teal rounded-sm" />
        {lang === 'uk' ? 'РОЗДІЛ 06' : 'SECTION 06'}
      </div>
      <h2 className="text-text-prim text-2xl sm:text-4xl font-heading font-bold leading-tight tracking-tight uppercase">
        {lang === 'uk' ? 'Матриця інтересів' : 'Matrix of Interests'}
      </h2>
      <p className="text-text-sec text-sm sm:text-base mt-2 max-w-3xl text-left mx-auto lg:mx-0 font-sans leading-relaxed">
        {lang === 'uk'
          ? 'Система створює «гру з позитивною сумою», де кожен учасник екосистеми отримує вимірну цінність від використання єдиної інфраструктури.'
          : 'The system creates a "positive-sum game," where every ecosystem participant derives measurable value from using a single infrastructure.'}
      </p>
    </div>

    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full pb-12">
      <div className="d-card !bg-surface-theme/20 !p-6 border-l-4 border-l-teal hover:border-l-gold transition-colors">
        <h3 className="text-teal font-heading text-lg font-bold uppercase mb-4 tracking-widest">{lang === 'uk' ? '🏛️ Держава' : '🏛️ State'}</h3>
        <ul className="space-y-3">
           <li className="flex gap-3"><span className="text-gold font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'НСЗУ: Економія бюджету на хибних шпиталізаціях.' : 'NHSU: Budget savings on false hospitalizations.'}</span></li>
           <li className="flex gap-3"><span className="text-gold font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Мінцифра: Детінізація ринку, інтеграція в екосистему Дія.' : 'MDT: Market formalization, Diia ecosystem integration.'}</span></li>
           <li className="flex gap-3"><span className="text-gold font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'МОЗ: Збагачення ЄСОЗ верифікованими даними.' : 'MoH: Enriching eHealth with verified data.'}</span></li>
        </ul>
      </div>
      
      <div className="d-card !bg-surface-theme/20 !p-6 border-l-4 border-l-gold hover:border-l-teal transition-colors">
        <h3 className="text-gold font-heading text-lg font-bold uppercase mb-4 tracking-widest">{lang === 'uk' ? '🌍 Донори' : '🌍 Donors'}</h3>
        <ul className="space-y-3">
           <li className="flex gap-3"><span className="text-teal font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Верифікований та вимірний імпакт (на відміну від звітів про "надані пайки").' : 'Verified and measurable impact.'}</span></li>
           <li className="flex gap-3"><span className="text-teal font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Зниження транзакційних та операційних витрат.' : 'Reduction in transactional and operational costs.'}</span></li>
           <li className="flex gap-3"><span className="text-teal font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Можливість залучати інструменти Blended Finance.' : 'Ability to attract Blended Finance tools.'}</span></li>
        </ul>
      </div>

      <div className="d-card !bg-surface-theme/20 !p-6 border-l-4 border-l-teal-bright hover:border-l-red-bright transition-colors">
        <h3 className="text-teal-bright font-heading text-lg font-bold uppercase mb-4 tracking-widest">{lang === 'uk' ? '🤝 Провайдери' : '🤝 Providers'}</h3>
        <ul className="space-y-3">
           <li className="flex gap-3"><span className="text-teal-bright font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Звільнення від паперової та електронної бюрократії.' : 'Freedom from paper and electronic bureaucracy.'}</span></li>
           <li className="flex gap-3"><span className="text-teal-bright font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Гарантовані та швидкі виплати (за 48 годин).' : 'Guaranteed and fast payouts (within 48 hours).'}</span></li>
           <li className="flex gap-3"><span className="text-teal-bright font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Стабільний потік клієнтів без витрат на маркетинг.' : 'Stable client flow without marketing costs.'}</span></li>
        </ul>
      </div>

      <div className="d-card !bg-surface-theme/20 !p-6 border-l-4 border-l-red-bright hover:border-l-teal transition-colors">
        <h3 className="text-red-bright font-heading text-lg font-bold uppercase mb-4 tracking-widest">{lang === 'uk' ? '👥 Пацієнти' : '👥 Patients'}</h3>
        <ul className="space-y-3">
           <li className="flex gap-3"><span className="text-red-bright font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Високі стандарти та гідний сервіс (private-like).' : 'High standards and dignified service (private-like).'}</span></li>
           <li className="flex gap-3"><span className="text-red-bright font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Безоплатна якісна допомога від сертифікованих фахівців.' : 'Free quality care from certified specialists.'}</span></li>
           <li className="flex gap-3"><span className="text-red-bright font-bold">✓</span> <span className="text-text-sec text-sm leading-relaxed">{lang === 'uk' ? 'Свобода вибору фахівця (замість примусового направлення).' : 'Freedom to choose a specialist (instead of forced referral).'}</span></li>
        </ul>
      </div>
    </div>
  </div>
);

export const IntegrationSlide = ({ lang }: SlideProps) => (
  <div className="flex flex-col h-full px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto w-full max-w-7xl mx-auto items-center justify-center">
    <div className="mb-10 w-full text-center">
      <div className="text-gold font-heading text-[10px] sm:text-[12px] font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-2 mb-4">
        <span className="w-2 h-2 bg-gold rounded-sm" />
        {lang === 'uk' ? 'РОЗДІЛ 07' : 'SECTION 07'}
      </div>
      <h2 className="text-text-prim text-3xl sm:text-5xl font-heading font-bold leading-tight tracking-tight uppercase max-w-4xl mx-auto">
        {lang === 'uk' ? 'Інтеграційне рішення' : 'Integration Solution'}
      </h2>
      <p className="text-text-sec text-sm sm:text-base mt-4 max-w-3xl mx-auto font-sans leading-relaxed">
        {lang === 'uk'
          ? 'Поєднання п\'яти ключових напрямів для формування єдиного ефективного ринку психологічної допомоги.'
          : 'Combining five key pillars to form a single efficient psychological assistance market.'}
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-6 w-full max-w-7xl">
      <div className="d-card !bg-surface-theme/20 !p-6 border-t-2 border-t-teal flex flex-col text-center hover:-translate-y-1 transition-transform">
        <h3 className="text-text-prim text-sm font-bold mb-3 uppercase tracking-tight text-teal">
          {lang === 'uk' ? 'Цифрові гуманітарні' : 'Digital Humanitarian'}
        </h3>
        <p className="text-text-sec text-xs leading-relaxed font-sans">
          {lang === 'uk' ? 'Платформи та фонди, що розподіляють міжнародну допомогу наданням верифікованих послуг.' : 'Platforms and funds distributing international aid through verified services.'}
        </p>
      </div>

      <div className="d-card !bg-surface-theme/20 !p-6 border-t-2 border-t-gold flex flex-col text-center hover:-translate-y-1 transition-transform">
        <h3 className="text-text-prim text-sm font-bold mb-3 uppercase tracking-tight text-gold">
          {lang === 'uk' ? 'Цифрові ринкові' : 'Digital Market'}
        </h3>
        <p className="text-text-sec text-xs leading-relaxed font-sans">
          {lang === 'uk' ? 'Маркетплейси та сайти з пошуку психологів (B2C), що підключаться до єдиної інфраструктури.' : 'Marketplaces and psychologist search sites (B2C) connecting to a unified infrastructure.'}
        </p>
      </div>

      <div className="d-card !bg-surface-theme/20 !p-6 border-t-2 border-t-teal-bright flex flex-col text-center hover:-translate-y-1 transition-transform">
        <h3 className="text-text-prim text-sm font-bold mb-3 uppercase tracking-tight text-teal-bright">
          {lang === 'uk' ? 'Державна Інфраструктура' : 'State Infrastructure'}
        </h3>
        <p className="text-text-sec text-xs leading-relaxed font-sans">
          {lang === 'uk' ? 'ЕСОЗ, Дія (Мінцифра), НСЗУ: інтеграція політик та верифікаційних реєстрів.' : 'eHealth, Diia (MinDigital), NHSU: integration of policies and verification registries.'}
        </p>
      </div>
      
      <div className="d-card !bg-surface-theme/20 !p-6 border-t-2 border-t-red-bright flex flex-col text-center hover:-translate-y-1 transition-transform">
        <h3 className="text-text-prim text-sm font-bold mb-3 uppercase tracking-tight text-red-bright">
          {lang === 'uk' ? 'Глобальні Ініціативи' : 'Global Initiatives'}
        </h3>
        <p className="text-text-sec text-xs leading-relaxed font-sans">
          {lang === 'uk' ? 'Взаємодія зі Світовим банком, ВООЗ, клінічними установами та донорами.' : 'Interaction with the World Bank, WHO, clinical institutions, and donors.'}
        </p>
      </div>

      <div className="d-card !bg-surface-theme/20 !p-6 border-t-2 border-t-gold flex flex-col text-center hover:-translate-y-1 transition-transform">
        <h3 className="text-text-prim text-sm font-bold mb-3 uppercase tracking-tight text-gold">
          {lang === 'uk' ? 'Банківські Системи' : 'Banking Systems'}
        </h3>
        <p className="text-text-sec text-xs leading-relaxed font-sans">
          {lang === 'uk' ? 'НБУ, Open Banking: контроль та кліринг прямих розрахунків від донора до фахівця.' : 'NBU, Open Banking: control and clearing of direct payments from donor to specialist.'}
        </p>
      </div>
    </div>
  </div>
);

export const ConsortiumSlide = ({ lang }: SlideProps) => (
  <div className="flex flex-col h-full px-6 sm:px-10 py-6 sm:py-8 overflow-y-auto w-full max-w-7xl mx-auto">
    <div className="mb-8 w-full text-center">
      <div className="text-teal-bright font-heading text-[10px] sm:text-[12px] font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-2 mb-4">
        <span className="w-2 h-2 bg-teal-bright rounded-sm" />
        {lang === 'uk' ? 'РОЗДІЛ 08' : 'SECTION 08'}
      </div>
      <h2 className="text-text-prim text-3xl sm:text-5xl font-heading font-bold leading-tight tracking-tight uppercase max-w-4xl mx-auto">
        {lang === 'uk' ? 'Глобальний Консорціум' : 'Global Consortium'}
      </h2>
      <p className="text-text-sec text-sm sm:text-base mt-2 max-w-2xl mx-auto font-sans leading-relaxed">
        {lang === 'uk'
          ? 'Технології світового рівня, адаптовані до українських реалій. Безкомпромісна експертиза в кожному модулі платформи.'
          : 'World-class technologies adapted to Ukrainian realities. Uncompromising expertise in every platform module.'}
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
       {/* Geha */}
       <div className="d-card !bg-surface-theme/30 !p-6 border-t-2 border-t-gold hover:-translate-y-1 transition-transform">
          <div className="text-gold font-bold text-xl mb-1 uppercase tracking-tight">Geha | CLALIT</div>
          <div className="text-text-sec text-[10px] font-bold tracking-[0.2em] mb-4 uppercase">Israel</div>
          <p className="text-text-prim text-sm font-sans mb-3 font-bold">{lang === 'uk' ? 'Клінічний протокол та ліцензування' : 'Clinical Protocol & Licensing'}</p>
          <ul className="text-text-sec text-[11px] font-sans space-y-2">
             <li className="flex gap-2"><span>•</span> {lang === 'uk' ? 'Доказова модель при ПТСР' : 'Evidence-based PTSD model'}</li>
             <li className="flex gap-2"><span>•</span> {lang === 'uk' ? 'Високі стандарти супервізії' : 'High standards of supervision'}</li>
          </ul>
       </div>
       
       {/* USC Bravemind */}
       <div className="d-card !bg-surface-theme/30 !p-6 border-t-2 border-t-teal hover:-translate-y-1 transition-transform">
          <div className="text-teal font-bold text-xl mb-1 uppercase tracking-tight">USC Bravemind</div>
          <div className="text-text-sec text-[10px] font-bold tracking-[0.2em] mb-4 uppercase">USA</div>
          <p className="text-text-prim text-sm font-sans mb-3 font-bold">{lang === 'uk' ? 'VR Терапія' : 'VR Therapy'}</p>
          <ul className="text-text-sec text-[11px] font-sans space-y-2">
             <li className="flex gap-2"><span>•</span> {lang === 'uk' ? 'Експозиційна терапія у VR' : 'Exposure therapy in VR'}</li>
             <li className="flex gap-2"><span>•</span> {lang === 'uk' ? 'Для військових та ветеранів' : 'For military & veterans'}</li>
          </ul>
       </div>

       {/* Quoroom */}
       <div className="d-card !bg-surface-theme/30 !p-6 border-t-2 border-t-teal-bright hover:-translate-y-1 transition-transform">
          <div className="text-teal-bright font-bold text-xl mb-1 uppercase tracking-tight">Quoroom</div>
          <div className="text-text-sec text-[10px] font-bold tracking-[0.2em] mb-4 uppercase">UK</div>
          <p className="text-text-prim text-sm font-sans mb-3 font-bold">{lang === 'uk' ? 'FinTech & Blockchain' : 'FinTech & Blockchain'}</p>
          <ul className="text-text-sec text-[11px] font-sans space-y-2">
             <li className="flex gap-2"><span>•</span> {lang === 'uk' ? 'Токенізація контрактів (Smart Contracts)' : 'Tokenization of contracts'}</li>
             <li className="flex gap-2"><span>•</span> {lang === 'uk' ? 'Автоматизований кліринг виплат' : 'Automated clearing & payouts'}</li>
          </ul>
       </div>

       {/* Enkidu */}
       <div className="d-card !bg-surface-theme/30 !p-6 border-t-2 border-t-red-bright hover:-translate-y-1 transition-transform">
          <div className="text-red-bright font-bold text-xl mb-1 uppercase tracking-tight">Enkidu</div>
          <div className="text-text-sec text-[10px] font-bold tracking-[0.2em] mb-4 uppercase">Global (SAP)</div>
          <p className="text-text-prim text-sm font-sans mb-3 font-bold">{lang === 'uk' ? 'Гуманітарна Логістика' : 'Humanitarian Logistics'}</p>
          <ul className="text-text-sec text-[11px] font-sans space-y-2">
             <li className="flex gap-2"><span>•</span> {lang === 'uk' ? 'Інтегрована ERP для гуманітарного сектору' : 'Integrated ERP for humanitarian sector'}</li>
             <li className="flex gap-2"><span>•</span> {lang === 'uk' ? 'SAP партнерство для масштабу' : 'SAP partnership for scale'}</li>
          </ul>
       </div>
    </div>
  </div>
);







