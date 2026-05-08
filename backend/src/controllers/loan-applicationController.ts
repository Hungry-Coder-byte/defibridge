// backend/src/controllers/loan-applicationController.ts
import { Request, Response } from 'express';
import { LoanApplication } from '../models/LoanApplication';
import { validateInput } from '../middleware/auth';
import { LoansService } from '../services/loans';

export const loanApplicationController = async (req: Request, res: Response) => {
  try {
    switch (req.method) {
      case 'GET':
        return getLoanApplication(req, res);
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

const getLoanApplication = async (req: Request, res: Response) => {
  try {
    const loanId = req.params.id;
    if (!loanId) {
      return res.status(400).json({ message: 'Invalid loan ID' });
    }
    const loanApplication = await LoansService.getLoanApplication(loanId);
    if (!loanApplication) {
      return res.status(404).json({ message: 'Loan application not found' });
    }
    return res.status(200).json(loanApplication);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

const createLoanApplication = async (req: Request, res: Response) => {
  try {
    const loanApplication = req.body as LoanApplication;
    if (!loanApplication) {
      return res.status(400).json({ message: 'Invalid loan application' });
    }
    const createdLoanApplication = await LoansService.createLoanApplication(loanApplication);
    return res.status(201).json(createdLoanApplication);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};