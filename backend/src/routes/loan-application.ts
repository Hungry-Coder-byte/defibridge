// backend/src/routes/loan-application.ts
import { Router, Request, Response } from 'express';
import { LoanApplication } from '../models/LoanApplication';
import { validateInput } from '../middleware/auth';
import { LoansService } from '../services/loans';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  try {
    const loans = await LoansService.getLoans();
    res.status(200).json(loans);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/', validateInput, async (req: Request, res: Response) => {
  try {
    const loanApplication = req.body as LoanApplication;
    const loan = await LoansService.createLoan(loanApplication);
    res.status(201).json(loan);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;