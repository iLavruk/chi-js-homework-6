import { Paper, Typography, Button, Stack } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant='h3'
        sx={{ mb: 1 }}
      >
        404
      </Typography>
      <Typography
        variant='body1'
        sx={{ mb: 2 }}
      >
        The page you are looking for does not exist.
      </Typography>
      <Stack
        direction='row'
        spacing={2}
      >
        <Button
          component={RouterLink}
          to='/'
          variant='contained'
        >
          Back to Home
        </Button>
      </Stack>
    </Paper>
  );
}
