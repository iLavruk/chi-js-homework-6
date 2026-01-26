import { Routes, Route } from 'react-router-dom';
import { useMemo, useState, useCallback } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

import { ThemeModeContext } from './context/ThemeModeContext';
import { HomePage, HeroesPage, AboutPage, NotFoundPage } from './pages';
import { AppLayout } from './components';

const App = () => {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem('theme-mode');
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  });

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      const nextMode = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme-mode', nextMode);
      return nextMode;
    });
  }, []);

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: { mode },
        components: {
          MuiAppBar: {
            styleOverrides: {
              root: ({ theme }) => ({
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? theme.palette.grey[900]
                    : theme.palette.primary.main,
              }),
            },
          },
          MuiDrawer: {
            styleOverrides: {
              paper: ({ theme }) => ({
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? theme.palette.grey[900]
                    : theme.palette.background.paper,
                borderRight: `1px solid ${theme.palette.divider}`,
              }),
            },
          },
          MuiPaper: {
            styleOverrides: {
              root: ({ theme }) => ({
                backgroundColor:
                  theme.palette.mode === 'dark'
                    ? theme.palette.grey[900]
                    : theme.palette.background.paper,
              }),
            },
          },
          MuiDataGrid: {
            styleOverrides: {
              root: ({ theme }) => ({
                border: 'none',

                '& .MuiDataGrid-columnHeaders': {
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? theme.palette.grey[900]
                      : theme.palette.grey[200],
                },

                '& .MuiDataGrid-row': {
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? theme.palette.grey[800]
                      : theme.palette.grey[50],
                },

                '& .MuiDataGrid-row:hover': {
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? theme.palette.grey[700]
                      : theme.palette.grey[200],
                },

                '& .MuiDataGrid-row.Mui-selected': {
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? theme.palette.grey[700]
                      : theme.palette.grey[300],
                },

                '& .MuiDataGrid-row.Mui-selected:hover': {
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? theme.palette.grey[600]
                      : theme.palette.grey[400],
                },

                '& .MuiDataGrid-footerContainer': {
                  backgroundColor:
                    theme.palette.mode === 'dark'
                      ? theme.palette.grey[900]
                      : theme.palette.grey[100],
                },

                '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': {
                  outline: 'none',
                },

                '& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within':
                  {
                    outline: 'none',
                  },
              }),
            },
          },
        },
      }),
    [mode],
  );
  return (
    <ThemeModeContext.Provider value={{ mode, toggleMode }}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        <Routes>
          <Route element={<AppLayout />}>
            <Route
              path='/'
              element={<HomePage />}
            />
            <Route
              path='/heroes'
              element={<HeroesPage />}
            />
            <Route
              path='/heroes/:id'
              element={<HeroesPage />}
            />
            <Route
              path='/about'
              element={<AboutPage />}
            />
            <Route
              path='*'
              element={<NotFoundPage />}
            />
          </Route>
        </Routes>
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export default App;
