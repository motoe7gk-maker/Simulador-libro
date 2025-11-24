import React from 'react';
import { Shield, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Expenses } from '../types';
import { formatMoney } from '../utils/calculations';

interface ModuleCaja1Props {
  expenses: Expenses;
  onChange: (expenses: Expenses) => void;
}

export const ModuleCaja1: React.FC<ModuleCaja1Props> = ({ expenses, onChange }) => {
  const handleExpenseChange = (key: string, value: number) => {
    onChange({ ...expenses, [key]: value });
  };

  const totalExpenses = Object.values(expenses).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-16 -mt-16 z-0" />
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-100 rounded-xl text-blue-600">
             <Shield size={24} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Caja 1: Tu Escudo</h2>
            <p className="text-xs text-slate-500">Gastos Mensuales & Fondo de Emergencia</p>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          {Object.entries(expenses).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between group">
              <label className="text-sm font-medium text-slate-600 capitalize group-hover:text-slate-800 transition-colors">
                {key}
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">$</span>
                <input 
                  type="number" 
                  value={value} 
                  onChange={(e) => handleExpenseChange(key, parseInt(e.target.value) || 0)} 
                  className="w-24 pl-6 pr-2 py-1 text-right font-bold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all text-sm"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-4">
          <div className="flex justify-between items-center">
             <span className="text-sm font-bold text-slate-700">Total Mensual</span>
             <span className="text-lg font-black text-slate-800">{formatMoney(totalExpenses)}</span>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-3">
             <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2 text-amber-600">
                    <AlertTriangle size={14} />
                    <span className="font-semibold">Mínimo (3 Meses)</span>
                </div>
                <span className="font-bold text-slate-700">{formatMoney(totalExpenses * 3)}</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2 text-emerald-600">
                    <CheckCircle2 size={14} />
                    <span className="font-semibold">Ideal (6 Meses)</span>
                </div>
                <span className="font-bold text-slate-700">{formatMoney(totalExpenses * 6)}</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};