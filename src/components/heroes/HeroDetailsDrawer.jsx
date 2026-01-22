import { useEffect, useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  Avatar,
  Divider,
  Toolbar,
  CircularProgress,
} from '@mui/material';
import { fetchHeroById } from '../../api/rickAndMortyApi';

export default function HeroDetailsDrawer({ heroId, isOpen, onClose }) {
  const [hero, setHero] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!heroId) return;

    const controller = new AbortController();

    async function loadHero() {
      try {
        setIsLoading(true);

        const data = await fetchHeroById(heroId, controller.signal);
        setHero(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error fetching heroe:', error);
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
              sx={{ width: 72, height: 72 }}
            />
            <Box>
              <Typography variant='h6'>{hero.name}</Typography>
              <Typography
                variant='body2'
                sx={{ opacity: 0.8 }}
              >
                {hero.status} • {hero.species}
              </Typography>
            </Box>
          </Box>

          <Divider />

          <Typography variant='body2'>
            <b>Gender:</b> {hero.gender}
          </Typography>
          <Typography variant='body2'>
            <b>Origin:</b> {hero.origin?.name}
          </Typography>
          <Typography variant='body2'>
            <b>Location:</b> {hero.location?.name}
          </Typography>
        </Box>
      )}
    </Drawer>
  );
}
