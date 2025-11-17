'use client';

import { Provider } from 'react-redux';
import { store, persistor } from '../store/index';
import { ReactNode } from 'react';

// Dynamic import for PersistGate to avoid type issues
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let PersistGate: any = null;
if (typeof window !== 'undefined') {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const persistIntegration = require('redux-persist/integration/react');
    PersistGate = persistIntegration.PersistGate;
  } catch {
    console.warn('redux-persist/integration/react not available');
  }
}

interface ReduxProviderProps {
  children: ReactNode;
}

export default function ReduxProvider({ children }: ReduxProviderProps) {
  return (
    <Provider store={store}>
      {persistor && PersistGate ? (
        <PersistGate loading={null} persistor={persistor}>
          {children}
        </PersistGate>
      ) : (
        children
      )}
    </Provider>
  );
}

