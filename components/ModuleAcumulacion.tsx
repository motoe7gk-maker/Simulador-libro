import React from 'react';
import { Sword } from 'lucide-react';
import { Wealth } from '../types';
import { InputSlider } from './InputSlider';

interface ModuleAcumulacionProps {
  wealth: Wealth;
  onChange: (wealth: Wealth) => void;
}

export const ModuleAcumulacion: React.FC<ModuleAcumulacionProps> = ({ wealth, onChange }) => {
  const handleWealthChange = (field: keyof Wealth, value: number) => {
    onChange({ ...wealth, [field]: value });
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50 rounded-bl-full -mr-16 -mt-16 z-0" />

        <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-violet-100 rounded-xl text-violet-600">
                    <Sword size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-800">Caja 2: Acumulación</h2>
                    <p className="text-xs text-slate-500">Construye tu Patrimonio</p>
                </div>
            </div>

            <div className="space-y-6">
                <InputSlider 
                    label="Edad Actual" 
                    value={wealth.currentAge} 
                    onChange={(v) => handleWealthChange('currentAge', v)} 
                    min={18} 
                    max={75} 
                    unit=" años" 
                />
                <InputSlider 
                    label="Edad de Retiro" 
                    value={wealth.retirementAge} 
                    onChange={(v) => handleWealthChange('retirementAge', v)} 
                    min={wealth.currentAge + 1} 
                    max={85} 
                    unit=" años" 
                />
                <hr className="border-slate-100" />
                <InputSlider 
                    label="Capital Inicial" 
                    value={wealth.initialCapital} 
                    onChange={(v) => handleWealthChange('initialCapital', v)} 
                    min={0} 
                    max={500000} 
                    step={1000} 
                    isCurrency 
                />
                <InputSlider 
                    label="Aporte Mensual" 
                    value={wealth.monthlyContribution} 
                    onChange={(v) => handleWealthChange('monthlyContribution', v)} 
                    min={0} 
                    max={10000} 
                    step={50} 
                    isCurrency 
                />
                <InputSlider 
                    label="Rendimiento Anual" 
                    value={wealth.growthRate} 
                    onChange={(v) => handleWealthChange('growthRate', v)} 
                    min={0} 
                    max={15} 
                    step={0.5} 
                    unit="%"
                    tooltip="S&P 500 histórico: ~10% (ajustado infl. ~7%)" 
                />
            </div>
        </div>
    </div>
  );
};