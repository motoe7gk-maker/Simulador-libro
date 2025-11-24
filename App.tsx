import React, { useState, useMemo } from 'react';
import { Shield, TrendingUp, DollarSign } from 'lucide-react';
import { ModuleCaja1 } from './components/ModuleCaja1';
import { ModuleAcumulacion } from './components/ModuleAcumulacion';
import { ModuleRetirement } from './components/ModuleRetirement';
import { ModuleDashboard } from './components/ModuleDashboard';
import { calculateProjections } from './utils/calculations';
import { AppState } from './types';

const INITIAL_STATE: AppState = {
  expenses: {
    alquiler: 800,
    comida: 400,
    transporte: 150,
    servicios: 200,
    otros: 100
  },
  wealth: {
    currentAge: 30,
    initialCapital: 10000,
    monthlyContribution: 500,
    growthRate: 8,
    retirementAge: 60,
    inflation: 3,
    retirementGrowthRate: 4
  },
  retirement: {
    pensionAmount: 0,
    pensionStartAge: 65,
    rentalIncome: 0,
    withdrawalStrategy: 'cover_expenses',
    fixedMonthlyWithdrawal: 2000,
    projectedMonthlyExpenses: 0,
    enableCustomExpense: false,
    lifeExpectancy: 90,
  },
};

export default function App() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);

  const handleStateChange = (category: keyof AppState, value: any) => {
    setState((prev) => ({
      ...prev,
      [category]: value,
    }));
  };

  const projections = useMemo(() => calculateProjections(state), [state]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <header className="mb-8 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-2xl shadow-lg mb-4">
          <TrendingUp className="text-white w-8 h-8" />
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
          Simulador Financiero
        </h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto">
          Diseña tu camino hacia la libertad financiera. Ajusta tus variables y visualiza el impacto en tu futuro.
        </p>
      </header>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left Column: Controls */}
        <div className="xl:col-span-4 space-y-6">
          <ModuleCaja1 
            expenses={state.expenses} 
            onChange={(val) => handleStateChange('expenses', val)} 
          />
          <ModuleAcumulacion 
            wealth={state.wealth} 
            onChange={(val) => handleStateChange('wealth', val)} 
          />
          <ModuleRetirement 
            retirement={state.retirement} 
            wealth={state.wealth}
            expenses={state.expenses}
            onChangeRetirement={(val) => handleStateChange('retirement', val)}
            onChangeWealth={(val) => handleStateChange('wealth', val)}
          />
        </div>

        {/* Right Column: Visualizations */}
        <div className="xl:col-span-8">
          <ModuleDashboard state={state} projections={projections} />
        </div>
      </div>
      
      <footer className="mt-12 text-center text-slate-400 text-sm py-8 border-t border-slate-200">
        <p>© 2024 Financial Freedom Simulator. Inspired by "Educación Financiera para Todos".</p>
      </footer>
    </div>
  );
}