import { useContext } from 'react';
import { SwapShelfContext, SwapShelfContextValue } from '../context/SwapShelfContext';

export function useSwapShelf(): SwapShelfContextValue {
  const ctx = useContext(SwapShelfContext);
  if (!ctx) {
    throw new Error('useSwapShelf must be used within a SwapShelfProvider');
  }
  return ctx;
}
