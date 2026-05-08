// backend/src/controllers/loansController.ts
import { Request, Response } from 'express';
import { LoanApplication } from '../models/LoanApplication';
import { validateInput } from '../middleware/auth';
import { LoansService } from '../services/loans';

export const loansController = async (req: Request, res: Response) => {
  try {
    switch (req.method) {
      case 'GET':
        return getLoans(req, res);
      case 'POST':
        return createLoanApplication(req, res);
      default:
        return res.status(405).json({ message: 'Method not allowed' });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

const getLoans = async (req: Request, res: Response) => {
  try {
    const loans = await LoansService.getLoans();
    res.status(200).json(loans);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

const createLoanApplication = async (req: Request, res: Response) => {
  try {
    const loanApplication = req.body as LoanApplication;
    const loan = await LoansService.createLoan(loanApplication);
    res.status(201).json(loan);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error' });
  }
};