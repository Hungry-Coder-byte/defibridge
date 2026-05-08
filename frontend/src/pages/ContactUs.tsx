// frontend/src/pages/ContactUs.tsx
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm';
import { ContactError } from '../components/ContactError';
import { useAuthStore } from '../store/authStore';
import { useApiClient } from '../api/client';
import { LoanApplication } from '../models/LoanApplication';

interface ContactUsProps {}

export const ContactUs: React.FC<ContactUsProps> = () => {
  const history = useHistory();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const authStore = useAuthStore();
  const apiClient = useApiClient();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setIsLoading(true);
      setError('');
      setSuccess(false);
      const formData = new FormData(e.target as HTMLFormElement);
      const response = await apiClient.post('/api/loan-application', formData);
      if (response.status === 201) {
        setSuccess(true);
        history.push('/');
      } else {
        setError('An error occurred while submitting your application. Please try again later.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred while submitting your application. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Contact Us</h1>
      <p>Reach out to us for more information or to get in touch with our team.</p>
      {success && <p className="text-green-500">Your application has been submitted successfully!</p>}
      {error && <p className="text-red-500">{error}</p>}
      <ContactForm onSubmit={handleSubmit} />
    </div>
  );
};