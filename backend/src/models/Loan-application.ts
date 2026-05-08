// backend/src/models/Loan-application.ts
import { Schema, model, Document } from 'mongoose';

export interface LoanApplication extends Document {
  loanAmount: number;
  interestRate: number;
  repaymentPeriod: number;
  repaymentFrequency: string;
  collateralType: string;
  collateralAmount: number;
}

const LoanApplicationSchema = new Schema<LoanApplication>({
  loanAmount: { type: Number, required: true },
  interestRate: { type: Number, required: true },
  repaymentPeriod: { type: Number, required: true },
  repaymentFrequency: { type: String, required: true },
  collateralType: { type: String, required: true },
  collateralAmount: { type: Number, required: true },
});

export const LoanApplicationModel = model<LoanApplication>('LoanApplication', LoanApplicationSchema);