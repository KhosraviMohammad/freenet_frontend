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
// Colors inspired by Lotus Tel logo (dark red/maroon)
const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: {
      main: '#800020', // Burgundy/Maroon - matching logo dark red
      light: '#A00030', // Lighter burgundy for hover states
      dark: '#600010', // Darker burgundy for pressed states
      contrastText: '#ffffff', // White text on dark red
    },
    secondary: {
      main: '#7F1D1D', // Dark red - complementary to primary
      light: '#991B1B', // Lighter dark red
      dark: '#5F1515', // Darker dark red
      contrastText: '#ffffff',
    },
    background: {
      default: '#f5f5f5', // Light gray background (maintains readability)
      paper: '#ffffff', // White for cards/paper
    },
    text: {
      primary: '#1a1a1a', // Dark text for light background
      secondary: 'rgba(0, 0, 0, 0.6)', // Secondary text
    },
    divider: 'rgba(0, 0, 0, 0.12)', // Subtle divider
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
    MuiDialogContent: {
      styleOverrides: {
        root: {
          paddingTop: '20px !important',
        },
      },
    },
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

