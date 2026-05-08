// frontend/src/components/Layout.tsx
import React from 'react';
import { useHistory } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface LayoutProps {}

export const Layout: React.FC<LayoutProps> = () => {
  const history = useHistory();

  return (
    <div className="flex flex-col h-screen">
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};