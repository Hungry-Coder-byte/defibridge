// frontend/src/pages/Homepage.tsx
import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { LoanCalculator } from './LoanCalculator';
import { AboutUs } from './AboutUs';
import { Blog } from './Blog';
import { ContactUs } from './ContactUs';

interface HomepageProps {}

const Homepage: React.FC<HomepageProps> = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await fetch('/api/loans');
      const data = await response.json();
      setIsLoading(false);
      console.log(data);
    } catch (error) {
      setError('Failed to load loans');
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1>Welcome to DeFiBridge</h1>
      <p>
        We are a decentralized finance platform that eliminates traditional banking barriers and democratizes finance for small and medium enterprises in India and underserved global markets.
      </p>
      {user ? (
        <>
          <h2>Welcome, {user.name}</h2>
          <LoanCalculator />
          <AboutUs />
          <Blog />
          <ContactUs />
        </>
      ) : (
        <p>Please log in to access your account</p>
      )}
    </div>
  );
};

export default Homepage;