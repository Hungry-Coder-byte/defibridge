// frontend/src/hooks/useAuth.ts
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { LoanApplication } from '../models/LoanApplication';
import { LoansService } from '../services/loans';

interface UseAuthProps {
  onLogin: (token: string) => void;
}

export const useAuth = ({ onLogin }: UseAuthProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const login = async (credentials: LoanApplication) => {
    try {
      setIsLoading(true);
      const response = await axios.post('/api/loan-application', credentials);
      onLogin(response.data.token);
      navigate('/');
    } catch (error) {
      setError('Invalid email or password');
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, error, login };
};