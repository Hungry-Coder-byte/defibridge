// backend/src/models/Loans.ts
import { Schema, model, Document } from 'mongoose';

export interface Loan extends Document {
  loanAmount: number;
  interestRate: number;
  repaymentPeriod: number;
  repaymentFrequency: string;
  collateralType: string;
  collateralAmount: number;
  loanStatus: string;
}

const LoanSchema = new Schema<Loan>({
  loanAmount: { type: Number, required: true },
  interestRate: { type: Number, required: true },
  repaymentPeriod: { type: Number, required: true },
  repaymentFrequency: { type: String, required: true },
  collateralType: { type: String, required: true },
  collateralAmount: { type: Number, required: true },
  loanStatus: { type: String, required: true },
});

export const Loan = model<Loan>('Loan', LoanSchema);