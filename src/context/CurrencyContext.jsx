import React, { createContext, useState, useCallback, useMemo, useEffect } from 'react';

export const CurrencyContext = createContext();

const CURRENCY_KEY = 'auramart-currency';

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem(CURRENCY_KEY) || 'INR'; // Default to INR
  });

  const exchangeRate = 85.5; // Example exchange rate: 1 USD = 85.5 INR

  useEffect(() => {
    localStorage.setItem(CURRENCY_KEY, currency);
  }, [currency]);

  const toggleCurrency = useCallback(() => {
    setCurrency((prev) => (prev === 'INR' ? 'USD' : 'INR'));
  }, []);

  const formatPrice = useCallback(
    (usdPrice) => {
      if (currency === 'INR') {
        const inrValue = usdPrice * exchangeRate;
        return new Intl.NumberFormat('en-IN', {
          style: 'currency',
          currency: 'INR',
          maximumFractionDigits: 0, // Typical for INR to not show paise for large amounts
        }).format(inrValue);
      }
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(usdPrice);
    },
    [currency, exchangeRate]
  );

  const value = useMemo(
    () => ({
      currency,
      toggleCurrency,
      formatPrice,
    }),
    [currency, toggleCurrency, formatPrice]
  );

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};
