import { useCallback } from 'react';
import { clearLocalStorage } from '../utils/clearLocalStorage';

export function useClearStorage(): () => void {
  return useCallback(clearLocalStorage, []);
}
