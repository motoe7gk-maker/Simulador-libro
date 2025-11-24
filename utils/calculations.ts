import { AppState, ProjectionPoint } from '../types';

export const formatMoney = (value: number | null): string => {
  if (value === null || isNaN(value)) return '$0';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

export const calculateProjections = (state: AppState): ProjectionPoint[] => {
  let projections: ProjectionPoint[] = [];
  let portfolioValue = state.wealth.initialCapital;
  let totalContributed = state.wealth.initialCapital;

  // Calculate base monthly expenses
  const currentTotalMonthlyExpenses = Object.values(state.expenses).reduce((a, b) => a + b, 0);
  
  // Determine the baseline cost of living to project
  const baseMonthlyCostOfLiving = state.retirement.enableCustomExpense && state.retirement.projectedMonthlyExpenses > 0
    ? state.retirement.projectedMonthlyExpenses
    : currentTotalMonthlyExpenses;

  for (let age = state.wealth.currentAge; age <= state.retirement.lifeExpectancy; age++) {
    const isAccumulation = age < state.wealth.retirementAge;
    const yearsToRetire = Math.max(0, age - state.wealth.currentAge);
    
    // Calculate Inflation adjusted cost of living
    const inflationFactor = Math.pow(1 + state.wealth.inflation / 100, yearsToRetire);
    const monthlyCostOfLivingAdjusted = baseMonthlyCostOfLiving * inflationFactor;
    const yearlyCostOfLiving = monthlyCostOfLivingAdjusted * 12;

    // Passive Income sources (Pension + Rental)
    const activePension = age >= state.retirement.pensionStartAge ? state.retirement.pensionAmount : 0;
    const totalPassiveIncomeMonthly = activePension + state.retirement.rentalIncome;
    const totalPassiveIncomeYearly = totalPassiveIncomeMonthly * 12;

    // Calculate Gap to cover from portfolio
    const monthlyGap = Math.max(0, monthlyCostOfLivingAdjusted - totalPassiveIncomeMonthly);
    
    // Determine Yearly Cash Flows
    const yearlyContribution = isAccumulation ? state.wealth.monthlyContribution * 12 : 0;
    
    let yearlyWithdrawal = 0;
    if (!isAccumulation) {
        if (state.retirement.withdrawalStrategy === 'cover_expenses') {
            yearlyWithdrawal = monthlyGap * 12;
        } else {
            // Fixed withdrawal adjusted for inflation since retirement start? 
            // For simplicity, we assume the fixed amount user enters is in "today's dollars" and we adjust it,
            // OR it's a raw number. Let's assume it scales with inflation to maintain purchasing power.
            yearlyWithdrawal = (state.retirement.fixedMonthlyWithdrawal * 12) * inflationFactor;
        }
    }

    // Growth Rate depends on phase
    const rate = isAccumulation ? state.wealth.growthRate / 100 : state.wealth.retirementGrowthRate / 100;

    // Interest Calculation (Simple approximation: contributions earn interest for half year on avg)
    const initialValueForYear = portfolioValue;
    const yearlyInterestEarned = (initialValueForYear + yearlyContribution / 2) * rate;
    
    // Update Portfolio
    portfolioValue += yearlyContribution + yearlyInterestEarned - yearlyWithdrawal;
    if (isAccumulation) {
        totalContributed += yearlyContribution;
    }
    // Note: totalContributed stays flat during retirement as no new money enters from pocket.

    if (portfolioValue < 0) portfolioValue = 0;

    projections.push({
      age,
      portfolioValue,
      totalContributed,
      yearlyInterestEarned,
      yearlyWithdrawal,
      yearlyCostOfLiving,
      passiveIncome: totalPassiveIncomeYearly
    });
  }
  return projections;
};