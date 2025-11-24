import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  ComposedChart, Line, Legend, ReferenceLine
} from 'recharts';
import { TrendingUp, DollarSign, Calendar, Activity } from 'lucide-react';
import { AppState, ProjectionPoint } from '../types';
import { formatMoney } from '../utils/calculations';

interface ModuleDashboardProps {
  state: AppState;
  projections: ProjectionPoint[];
}

export const ModuleDashboard: React.FC<ModuleDashboardProps> = ({ state, projections }) => {
  const finalProjection = projections[projections.length - 1];
  const retirementIndex = projections.findIndex(p => p.age === state.wealth.retirementAge);
  const retirementProjection = projections[retirementIndex] || finalProjection;
  
  // Find point where money runs out (if any)
  const bankruptcyPoint = projections.find(p => p.age >= state.wealth.retirementAge && p.portfolioValue <= 0);

  const StatCard = ({ icon: Icon, label, value, subtext, colorClass }: any) => (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-start space-x-4">
      <div className={`p-3 rounded-xl ${colorClass} text-white shadow-md`}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-slate-500 text-sm font-medium">{label}</p>
        <h3 className="text-2xl font-black text-slate-800 my-1">{value}</h3>
        {subtext && <p className="text-xs text-slate-400">{subtext}</p>}
      </div>
    </div>
  );

  // --- CUSTOM TOOLTIPS ---

  const CustomPortfolioTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload as ProjectionPoint;
      const interest = data.portfolioValue - data.totalContributed;
      const isRetired = data.age >= state.wealth.retirementAge;

      // Cálculos auxiliares para mostrar el desglose
      const monthlyExpense = data.yearlyCostOfLiving / 12;

      return (
        <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-slate-200 text-sm z-50 min-w-[280px]">
          <p className="font-bold text-slate-800 mb-2 border-b border-slate-100 pb-2">Edad: {label} años</p>
          
          <div className="space-y-3">
            <div>
              <p className="text-blue-600 font-bold text-lg">{formatMoney(data.portfolioValue)}</p>
              <p className="text-xs text-slate-500">Valor Total Portafolio</p>
            </div>
            
            <div className="grid grid-cols-2 gap-2 pt-1 border-b border-slate-100 pb-2">
                <div>
                    <span className="block text-xs text-slate-400">Capital Aportado</span>
                    <span className="font-semibold text-slate-600">{formatMoney(data.totalContributed)}</span>
                </div>
                <div>
                    <span className="block text-xs text-slate-400">Interés Generado</span>
                    <span className="font-semibold text-emerald-600">+{formatMoney(interest)}</span>
                </div>
            </div>

            {isRetired && (
                <div className="bg-slate-50 rounded-lg p-3 space-y-2 border border-slate-100">
                    <p className="text-xs font-bold text-slate-700 uppercase tracking-wide border-b border-slate-200 pb-1">Análisis de Retiro</p>
                    
                    {/* Explicación del Gasto */}
                    <div>
                        <div className="flex justify-between text-xs text-red-500 font-medium">
                            <span>Gasto Anual Necesario:</span>
                            <span>{formatMoney(data.yearlyCostOfLiving)}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 text-right mt-0.5">
                            ({formatMoney(monthlyExpense)}/mes ajustado × 12)
                        </div>
                    </div>

                    {/* Explicación de Ingresos Pasivos (si hay) */}
                    {data.passiveIncome > 0 && (
                        <div className="flex justify-between text-xs text-emerald-600 font-medium">
                            <span>- Ingresos Pasivos:</span>
                            <span>{formatMoney(data.passiveIncome)}</span>
                        </div>
                    )}

                    {/* Resultado Final: Retiro del Portafolio */}
                    <div className="flex justify-between text-xs text-amber-600 font-bold border-t border-slate-200 pt-2">
                        <span>= Retiro del Portafolio:</span>
                        <span>{formatMoney(data.yearlyWithdrawal)}</span>
                    </div>
                </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomCashFlowTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload as ProjectionPoint;
      const monthlyExpense = data.yearlyCostOfLiving / 12;

      return (
        <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-slate-200 text-sm z-50 min-w-[250px]">
          <p className="font-bold text-slate-800 mb-2 border-b border-slate-100 pb-2">Edad: {label} años</p>
          
          <div className="space-y-3">
            {/* Gasto Anual */}
            <div>
               <div className="flex justify-between items-center">
                    <span className="font-semibold text-red-500">Gasto Anual:</span>
                    <span className="font-bold text-slate-700">{formatMoney(data.yearlyCostOfLiving)}</span>
               </div>
               <p className="text-[10px] text-slate-400 mt-0.5">
                   = {formatMoney(monthlyExpense)}/mes (con inflación) × 12
               </p>
            </div>

            {/* Ingreso Pasivo */}
            <div>
               <div className="flex justify-between items-center">
                    <span className="font-semibold text-emerald-600">Ingreso Pasivo:</span>
                    <span className="font-bold text-slate-700">{formatMoney(data.passiveIncome)}</span>
               </div>
               <p className="text-[10px] text-slate-400 mt-0.5">
                   (Pensión + Rentas)
               </p>
            </div>

            {/* Retiro Portafolio */}
            <div className="pt-2 border-t border-slate-100">
               <div className="flex justify-between items-center">
                    <span className="font-semibold text-amber-500">Retiro de Portafolio:</span>
                    <span className="font-bold text-slate-700">{formatMoney(data.yearlyWithdrawal)}</span>
               </div>
               <p className="text-[10px] text-slate-400 mt-0.5 italic">
                   Déficit a cubrir (Gasto - Pasivos)
               </p>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Key Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          icon={DollarSign} 
          label="Patrimonio al Retiro" 
          value={formatMoney(retirementProjection.portfolioValue)} 
          subtext={`A los ${state.wealth.retirementAge} años`}
          colorClass="bg-blue-600"
        />
         <StatCard 
          icon={TrendingUp} 
          label="Interés Compuesto Total" 
          value={formatMoney(retirementProjection.portfolioValue - retirementProjection.totalContributed)} 
          subtext="Dinero generado por tu dinero"
          colorClass="bg-emerald-500"
        />
        <StatCard 
          icon={Calendar} 
          label="Duración del Capital" 
          value={bankruptcyPoint ? `${bankruptcyPoint.age} años` : `+${state.retirement.lifeExpectancy} años`} 
          subtext={bankruptcyPoint ? "El dinero se acaba antes de tiempo" : "Cubres tu esperanza de vida"}
          colorClass={bankruptcyPoint ? "bg-red-500" : "bg-violet-500"}
        />
        <StatCard 
          icon={Activity} 
          label="Ingreso Mensual (4%)" 
          value={formatMoney((retirementProjection.portfolioValue * 0.04) / 12)} 
          subtext="Regla segura de retiro"
          colorClass="bg-amber-500"
        />
      </div>

      {/* Main Chart Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Proyección de Patrimonio</h3>
            <p className="text-slate-500 text-sm">Evolución de tu capital vs Aportaciones a lo largo del tiempo</p>
          </div>
          <div className="flex items-center gap-4 mt-4 md:mt-0 text-xs font-medium">
             <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span>Interés Compuesto</span>
             </div>
             <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-300"></span>
                <span>Capital Aportado</span>
             </div>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projections} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorPortfolio" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="age" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12 }} 
                label={{ value: 'Edad', position: 'insideBottomRight', offset: -5 }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#64748b', fontSize: 12 }} 
                tickFormatter={formatMoney}
                width={80}
              />
              <Tooltip content={<CustomPortfolioTooltip />} />
              <ReferenceLine x={state.wealth.retirementAge} stroke="#f59e0b" strokeDasharray="3 3" label={{ value: "Retiro", position: 'insideTopLeft', fill: '#f59e0b', fontSize: 12 }} />
              
              <Area 
                type="monotone" 
                dataKey="portfolioValue" 
                name="Valor Total"
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorPortfolio)" 
              />
              <Area 
                type="monotone" 
                dataKey="totalContributed" 
                name="Capital Aportado"
                stroke="#cbd5e1" 
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="transparent" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Income vs Expenses Chart */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
           <h3 className="text-lg font-bold text-slate-800 mb-1">Flujo de Caja en Retiro</h3>
           <p className="text-slate-500 text-xs mb-6">Ingresos Pasivos vs Costo de Vida (Ajustado por Inflación)</p>
           
           <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={projections.filter(p => p.age >= state.wealth.retirementAge - 5)} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="age" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} tickFormatter={formatMoney} width={60} />
                    <Tooltip content={<CustomCashFlowTooltip />} />
                    <Legend />
                    <ReferenceLine x={state.wealth.retirementAge} stroke="#f59e0b" strokeDasharray="3 3" />
                    <Line type="monotone" dataKey="yearlyCostOfLiving" name="Gasto Anual" stroke="#ef4444" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="passiveIncome" name="Ingreso Pasivo (Pensión+Rentas)" stroke="#10b981" strokeWidth={2} dot={false} />
                    <Area type="monotone" dataKey="yearlyWithdrawal" name="Retiro de Portafolio" fill="#f59e0b" stroke="#f59e0b" fillOpacity={0.2} />
                </ComposedChart>
            </ResponsiveContainer>
           </div>
        </div>

        {/* Withdrawal Analysis */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex flex-col justify-center">
             <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-slate-800">Análisis de Brecha</h3>
                <p className="text-slate-500 text-xs">¿Cuánto necesitas vs Cuánto tienes?</p>
             </div>
             
             <div className="space-y-6">
                <div>
                    <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-600">Meta Financiera (Capital Ideal)</span>
                        <span className="font-bold text-slate-800">
                            {formatMoney((retirementProjection.yearlyCostOfLiving - retirementProjection.passiveIncome) * 25)}
                        </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                        <div 
                            className="bg-blue-600 h-3 rounded-full transition-all duration-1000" 
                            style={{ width: `${Math.min(100, (retirementProjection.portfolioValue / ((retirementProjection.yearlyCostOfLiving - retirementProjection.passiveIncome) * 25)) * 100)}%` }}
                        ></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 text-right">Basado en la regla del 4% (F.I.R.E)</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <h4 className="font-bold text-blue-800 text-sm mb-2">Consejo Inteligente</h4>
                    {bankruptcyPoint ? (
                        <p className="text-xs text-blue-700 leading-relaxed">
                            <strong className="block mb-1">⚠️ Peligro de agotamiento</strong>
                            Tu capital podría agotarse a los {bankruptcyPoint.age} años. Considera aumentar tu aporte mensual en un 
                            <strong> {formatMoney(state.wealth.monthlyContribution * 0.2)} </strong> 
                            o retrasar tu retiro 2 años para asegurar tu futuro.
                        </p>
                    ) : (
                         <p className="text-xs text-blue-700 leading-relaxed">
                            <strong className="block mb-1">✅ Estás en camino seguro</strong>
                            Tu plan financiero cubre tu esperanza de vida con un excedente. Podrías considerar retirarte antes o reducir tus aportes actuales para disfrutar más hoy.
                        </p>
                    )}
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};