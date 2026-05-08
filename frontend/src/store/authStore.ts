// frontend/src/store/authStore.ts
import { createState, useState } from 'zustand';
import { LoanApplication } from '../models/LoanApplication';

interface AuthState {
  isAuthenticated: boolean;
  user?: LoanApplication;
}

const initialState: AuthState = {
  isAuthenticated: false,
};

export const useAuthStore = createState(initialState);