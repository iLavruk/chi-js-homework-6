import { useEffect, useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Avatar,
  Divider,
  Toolbar,
  CircularProgress,
  Alert,
} from '@mui/material';
import { fetchHeroById } from '../../api/rickAndMortyApi';

export default function HeroDetailsDrawer({ heroId, isOpen, onClose }) {
  const [hero, setHero] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!heroId) return;

    const controller = new AbortController();

    async function loadHero() {
      try {
        setError(null);
        setHero(null);
        setIsLoading(true);

        const data = await fetchHeroById(heroId, controller.signal);
        setHero(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error fetching hero:', error);
          setError(error?.message || 'Failed to load hero.');
        }
      } finally {
        setIsLoading(false);
      }
    }

    loadHero();
    return () => controller.abort();
  }, [heroId]);

  return (
    <Drawer
      anchor='right'
      open={isOpen}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': { width: 360, p: 2 },
      }}
    >
      <Toolbar />
      <Typography variant='h6'>Hero</Typography>
      <Divider sx={{ my: 2 }} />

      {error && (
        <Alert
          severity='error'
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      )}

      {isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {!isLoading && hero && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              src={hero.image}
              alt={hero.name}
              sx={{ width: 72, height: 72 }}
            />
            <Box>
              <Typography variant='h6'>{hero.name}</Typography>
              <Typography
                variant='body2'
                sx={{ opacity: 0.8 }}
              >
                {hero.status} - {hero.species}
              </Typography>
            </Box>
          </Box>

          <Divider />

          <Typography variant='body2'>
            <Typography
              component='span'
              sx={{ fontWeight: 600 }}
            >
              Gender:
            </Typography>{' '}
            {hero.gender}
          </Typography>
          <Typography variant='body2'>
            <Typography
              component='span'
              sx={{ fontWeight: 600 }}
            >
              Origin:
            </Typography>{' '}
            {hero.origin?.name}
          </Typography>
          <Typography variant='body2'>
            <Typography
              component='span'
              sx={{ fontWeight: 600 }}
            >
              Location:
            </Typography>{' '}
            {hero.location?.name}
          </Typography>
        </Box>
      )}
    </Drawer>
  );
}
