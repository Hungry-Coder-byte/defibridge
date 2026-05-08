// frontend/src/api/client.ts
import axios from 'axios';
import { useEffect, useState } from 'react';
import { LoanApplication } from '../models/LoanApplication';

interface APIResponse<T> {
  data: T;
}

const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});

export const useGetLoans = () => {
  const [loans, setLoans] = useState<LoanApplication[]>([]);

  useEffect(() => {
    apiClient.get('/api/loans').then((response: APIResponse<LoanApplication[]>) => {
      setLoans(response.data);
    });
  }, []);

  return loans;
};

export const useCreateLoanApplication = (loanApplication: LoanApplication) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!loanApplication) return;

    setIsLoading(true);
    apiClient.post('/api/loan-application', loanApplication).then((response: APIResponse<LoanApplication>) => {
      setIsLoading(false);
      setError(null);
    }).catch((error: any) => {
      setIsLoading(false);
      setError(error.message);
    });
  }, [loanApplication]);

  return { isLoading, error };
};