import { useDispatch, useSelector } from 'react-redux';
import type { UseAppDispatch, UseAppSelector, RootState } from './index';

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: UseAppDispatch = useDispatch;
export const useAppSelector: UseAppSelector = useSelector;

// Helper hook to get specific state slice
export const useAppSelectorTyped = <T>(selector: (state: RootState) => T): T => {
  return useSelector(selector);
};

