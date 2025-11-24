import React, { useState } from 'react';
import { Armchair, ChevronDown, ChevronUp, Calculator, TrendingUp } from 'lucide-react';
import { Retirement, Wealth, Expenses } from '../types';
import { InputSlider } from './InputSlider';
import { formatMoney } from '../utils/calculations';

interface ModuleRetirementProps {
  retirement: Retirement;
  wealth: Wealth;
  expenses: Expenses;
  onChangeRetirement: (r: Retirement) => void;
  onChangeWealth: (w: Wealth) => void;
}

export const ModuleRetirement: React.FC<ModuleRetirementProps> = ({ 
    retirement, 
    wealth, 
    expenses,
    onChangeRetirement, 
    onChangeWealth 
}) => {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const handleRetirementChange = (field: keyof Retirement, value: any) => {
    onChangeRetirement({ ...retirement, [field]: value });
  };

  const handleWealthChange = (field: keyof Wealth, value: number) => {
    onChangeWealth({ ...wealth, [field]: value });
  };

  const currentExpenses = Object.values(expenses).reduce((a, b) => a + b, 0);

  // Calculate Future Value of Expenses
  const baseExpenses = retirement.enableCustomExpense ? retirement.projectedMonthlyExpenses : currentExpenses;
  const yearsToRetirement = Math.max(0, wealth.retirementAge - wealth.currentAge);
  const inflationFactor = Math.pow(1 + wealth.inflation / 100, yearsToRetirement);
  const futureExpenses = baseExpenses * inflationFactor;

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-bl-full -mr-16 -mt-16 z-0" />

        <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-amber-100 rounded-xl text-amber-600">
                    <Armchair size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Caja 3: Retiro</h2>
                    <p className="text-xs text-slate-500">Planificación de Distribución</p>
                </div>
            </div>

            <div className="space-y-6">
                 {/* Cost of Living Settings */}
                 <div className="bg-slate-50 p-4 rounded-xl">
                    <div className="flex items-center justify-between mb-3">
                        <label className="text-sm font-semibold text-slate-700">Gasto Mensual Estimado (Hoy)</label>
                        <button 
                            onClick={() => handleRetirementChange('enableCustomExpense', !retirement.enableCustomExpense)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${retirement.enableCustomExpense ? 'bg-amber-500' : 'bg-slate-300'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${retirement.enableCustomExpense ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>
                    {retirement.enableCustomExpense ? (
                         <InputSlider 
                            label="" 
                            value={retirement.projectedMonthlyExpenses} 
                            onChange={(v) => handleRetirementChange('projectedMonthlyExpenses', v)} 
                            min={500} 
                            max={20000} 
                            step={100} 
                            isCurrency 
                        />
                    ) : (
                        <div className="text-center p-2 border border-dashed border-slate-300 rounded-lg bg-white/50">
                            <span className="text-xs text-slate-500">Usando gastos actuales de Caja 1</span>
                            <div className="font-bold text-slate-700">{formatMoney(currentExpenses)}</div>
                        </div>
                    )}
                    
                    {/* Future Value Display */}
                    <div className="mt-4 pt-3 border-t border-slate-200/60 flex flex-col gap-1">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1.5 text-xs text-slate-500">
                                <TrendingUp size={14} className="text-amber-500" />
                                <span>Futuro (Inflación {wealth.inflation}%)</span>
                            </div>
                            <div className="text-right">
                                <span className="font-bold text-slate-800 text-sm block">
                                    {formatMoney(futureExpenses)}
                                </span>
                            </div>
                        </div>
                        <p className="text-[10px] text-slate-400 text-right">
                           Monto necesario a los {wealth.retirementAge} años
                        </p>
                    </div>
                 </div>

                 <InputSlider 
                    label="Pensión del Estado / Privada" 
                    value={retirement.pensionAmount} 
                    onChange={(v) => handleRetirementChange('pensionAmount', v)} 
                    min={0} 
                    max={5000} 
                    step={50} 
                    isCurrency 
                />

                <InputSlider 
                    label="Edad inicio Pensión" 
                    value={retirement.pensionStartAge} 
                    onChange={(v) => handleRetirementChange('pensionStartAge', v)} 
                    min={55} 
                    max={75} 
                    unit=" años" 
                />
            </div>

            <button 
                onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
                className="flex items-center justify-center w-full mt-6 py-2 text-xs font-bold text-slate-500 uppercase tracking-wide hover:text-slate-700 transition-colors"
            >
                {isAdvancedOpen ? 'Ocultar Avanzado' : 'Mostrar Avanzado'}
                {isAdvancedOpen ? <ChevronUp size={14} className="ml-1" /> : <ChevronDown size={14} className="ml-1" />}
            </button>

            {isAdvancedOpen && (
                <div className="mt-4 space-y-6 animate-in slide-in-from-top-2 fade-in duration-300">
                    <div className="p-4 border border-slate-100 rounded-xl space-y-4">
                        <InputSlider 
                            label="Inflación Estimada" 
                            value={wealth.inflation} 
                            onChange={(v) => handleWealthChange('inflation', v)} 
                            min={0} 
                            max={10} 
                            step={0.1} 
                            unit="%" 
                        />
                         <InputSlider 
                            label="Rendimiento en Retiro" 
                            value={wealth.retirementGrowthRate} 
                            onChange={(v) => handleWealthChange('retirementGrowthRate', v)} 
                            min={0} 
                            max={10} 
                            step={0.5} 
                            unit="%"
                            tooltip="Más conservador que en acumulación"
                        />
                         <InputSlider 
                            label="Esperanza de Vida" 
                            value={retirement.lifeExpectancy} 
                            onChange={(v) => handleRetirementChange('lifeExpectancy', v)} 
                            min={75} 
                            max={100} 
                            unit=" años" 
                        />
                    </div>
                </div>
            )}
        </div>
    </div>
  );
};