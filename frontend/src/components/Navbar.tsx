// frontend/src/components/Navbar.tsx
import React from 'react';
import { useHistory } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useApiClient } from '../api/client';
import { LoanApplication } from '../models/LoanApplication';

interface NavbarProps {}

export const Navbar: React.FC<NavbarProps> = () => {
  const history = useHistory();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loanApplication, setLoanApplication] = useState<LoanApplication | null>(null);
  const { isAuthenticated } = useAuthStore();
  const apiClient = useApiClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await apiClient.post('/loan-application', loanApplication);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto p-4">
        <div className="flex justify-between items-center">
          <Link to="/">
            <img src="/logo.svg" alt="DeFiBridge Logo" />
          </Link>
          {isAuthenticated ? (
            <>
              <button onClick={() => history.push('/loan-application')}>Apply for a loan</button>
              <button onClick={() => history.push('/dashboard')}>Dashboard</button>
            </>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
};