import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for debouncing values
 * Speed Task Q2 - useDebounce Hook (300ms delay)
 * 
 * @param {*} value - The value to debounce
 * @param {number} delay - Delay in milliseconds (default: 300)
 * @returns {*} - Debounced value
 */
export default function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  const updateDebouncedValue = useCallback(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  useEffect(() => {
    const cleanup = updateDebouncedValue();
    return cleanup;
  }, [value, delay, updateDebouncedValue]);

  return debouncedValue;
}
