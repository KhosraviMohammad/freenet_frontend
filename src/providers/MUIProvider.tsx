'use client';

import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { ReactNode } from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import rtlPlugin from 'stylis-plugin-rtl';

// Create RTL cache
const cacheRtl = createCache({
  key: 'muirtl',
  stylisPlugins: [rtlPlugin],
});

// Create a custom theme with RTL support
const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#dc2626', // red-600
      light: '#ef4444', // red-500
      dark: '#b91c1c', // red-700
    },
    secondary: {
      main: '#7c3aed', // purple-600
      light: '#a78bfa', // purple-400
      dark: '#5b21b6', // purple-800
    },
    background: {
      default: '#fef2f2', // red-50
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'IRANSansX, Arial, sans-serif',
    h1: {
      fontFamily: 'IRANSansX, Arial, sans-serif',
    },
    h2: {
      fontFamily: 'IRANSansX, Arial, sans-serif',
    },
    h3: {
      fontFamily: 'IRANSansX, Arial, sans-serif',
    },
    h4: {
      fontFamily: 'IRANSansX, Arial, sans-serif',
    },
    h5: {
      fontFamily: 'IRANSansX, Arial, sans-serif',
    },
    h6: {
      fontFamily: 'IRANSansX, Arial, sans-serif',
    },
    body1: {
      fontFamily: 'IRANSansX, Arial, sans-serif',
    },
    body2: {
      fontFamily: 'IRANSansX, Arial, sans-serif',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: 'IRANSansX, Arial, sans-serif',
        },
      },
    },
  },
});

interface MUIProviderProps {
  children: ReactNode;
}

export default function MUIProvider({ children }: MUIProviderProps) {
  return (
    <CacheProvider value={cacheRtl}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}

