// frontend/src/types/index.ts

export interface Loan {
  loanAmount: number;
  interestRate: number;
  repaymentPeriod: number;
  repaymentFrequency: string;
  collateralType: string;
  collateralAmount: number;
  loanStatus: string;
}

export interface LoanApplication {
  loanAmount: number;
  interestRate: number;
  repaymentPeriod: number;
  repaymentFrequency: string;
  collateralType: string;
  collateralAmount: number;
}