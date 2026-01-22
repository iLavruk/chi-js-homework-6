import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Paper, Typography, CircularProgress, Box } from '@mui/material';
import { fetchHeroes } from '../api/rickAndMortyApi';
import { HeroesTable, HeroDetailsDrawer } from '../components';

export default function HeroesPage() {
  const [heroesRows, setHeroesRows] = useState([]);
  const [isHeroesLoading, setIsHeroesLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const controller = new AbortController();

    async function loadHeroes() {
      try {
        setIsHeroesLoading(true);

        const apiPage = page + 1;

        const { results, totalCount } = await fetchHeroes(
          apiPage,
          controller.signal,
        );

        setTotalCount(totalCount);

        const tableRows = results.map((hero) => ({
          id: hero.id,
          name: hero.name,
          status: hero.status,
        }));

        setHeroesRows(tableRows);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error fetching heroes:', error);
        }
      } finally {
        setIsHeroesLoading(false);
      }
    }

    loadHeroes();

    return () => controller.abort();
  }, [page]);

  function handleHeroRowClick(params) {
    navigate(`/heroes/${params.row.id}`);
  }

  function handlePaginationModelChange(model) {
    setPage(model.page);
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Typography
        variant='h3'
        sx={{ mb: 2 }}
      >
        Heroes
      </Typography>
      
      {isHeroesLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
          <CircularProgress size={22} />
        </Box>
      )}
      
      <HeroesTable
        rows={heroesRows}
        loading={isHeroesLoading}
        onRowClick={handleHeroRowClick}
        page={page}
        totalCount={totalCount}
        onPageChange={handlePaginationModelChange}
      />

      <HeroDetailsDrawer
        heroId={id}
        isOpen={Boolean(id)}
        onClose={() => navigate('/heroes')}
      />
    </Paper>
  );
}
