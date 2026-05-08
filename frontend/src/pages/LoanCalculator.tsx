// frontend/src/pages/LoanCalculator.tsx
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { LoanCalculatorForm } from '../components/LoanCalculatorForm';
import { LoanCalculatorResult } from '../components/LoanCalculatorResult';
import { LoanCalculatorError } from '../components/LoanCalculatorError';
import { useAuthStore } from '../store/authStore';
import { useApiClient } from '../api/client';
import { LoanApplication } from '../models/LoanApplication';

interface LoanCalculatorProps {}

export const LoanCalculator: React.FC<LoanCalculatorProps> = () => {
  const history = useHistory();
  const authStore = useAuthStore();
  const apiClient = useApiClient();

  const [loanApplication, setLoanApplication] = useState<LoanApplication | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await apiClient.post('/loan-application', loanApplication);
      if (response.status === 201) {
        history.push('/loan-calculator/result');
      } else {
        throw new Error('Failed to submit loan application');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.FormEvent<HTMLInputElement>) => {
    e.preventDefault();
    const target = e.target as HTMLInputElement;
    const value = parseFloat(target.value);
    setLoanApplication({ ...loanApplication, [target.name]: value });
  };

  return (
    <div className="container">
      <h1>Loan Calculator</h1>
      {error && <LoanCalculatorError message={error} />}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <LoanCalculatorForm onChange={handleChange} onSubmit={handleSubmit} />
          <LoanCalculatorResult loanApplication={loanApplication} />
        </>
      )}
    </div>
  );
};