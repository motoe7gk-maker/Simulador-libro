export interface Expenses {
  alquiler: number;
  comida: number;
  transporte: number;
  servicios: number;
  otros: number;
  [key: string]: number;
}

export interface Wealth {
  currentAge: number;
  initialCapital: number;
  monthlyContribution: number;
  growthRate: number; // Annual percentage
  retirementAge: number;
  inflation: number; // Annual percentage
  retirementGrowthRate: number; // Conservative rate during retirement
}

export interface Retirement {
  pensionAmount: number;
  pensionStartAge: number;
  rentalIncome: number;
  withdrawalStrategy: 'cover_expenses' | 'fixed_amount';
  fixedMonthlyWithdrawal: number;
  projectedMonthlyExpenses: number;
  enableCustomExpense: boolean;
  lifeExpectancy: number;
}

export interface AppState {
  expenses: Expenses;
  wealth: Wealth;
  retirement: Retirement;
}

export interface ProjectionPoint {
  age: number;
  portfolioValue: number;
  totalContributed: number;
  yearlyInterestEarned: number;
  yearlyWithdrawal: number;
  yearlyCostOfLiving: number;
  passiveIncome: number;
}