import { Routes, Route } from 'react-router-dom';
import { useMemo, useState, useCallback } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

import { ThemeModeContext } from './context/ThemeModeContext';
import { HomePage, HeroesPage, AboutPage } from './pages';
import { AppLayout } from './components';

const App = () => {
  const [mode, setMode] = useState('light');

  const toggleMode = useCallback(() => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const muiTheme = useMemo(() => createTheme({ palette: { mode } }), [mode]);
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
          </Route>
        </Routes>
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
};

export default App;
