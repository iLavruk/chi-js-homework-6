import { Outlet } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography } from '@mui/material';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useThemeMode } from '../../context/ThemeModeContext';
import { SideNavigation } from '../index';

export default function AppLayout() {
  const { mode, toggleMode } = useThemeMode();
  const isDark = mode === 'dark';
  const drawerWidth = 240;

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position='fixed'
        sx={{
          zIndex: (t) => t.zIndex.drawer + 1,
        }}
      >
        <Toolbar>
          <Typography variant='h6'>React Context Heroes</Typography>
          <Box sx={{ flexGrow: 1 }} />

          <FormControlLabel
            control={
              <Switch
                checked={isDark}
                onChange={toggleMode}
                color='default'
              />
            }
            label={isDark ? 'Night' : 'Day'}
          />
        </Toolbar>
      </AppBar>

      <SideNavigation drawerWidth={drawerWidth} />

      <Box
        component='main'
        sx={{
          flexGrow: 1,
          p: 2,
          minWidth: 0,
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
