import { Paper, Typography } from '@mui/material';

export default function HomePage() {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography
        variant='h4'
        sx={{ mb: 1 }}
      >
        Home
      </Typography>
      <Typography>
        Welcome to Heroes. Use the menu to browse characters and open details.
      </Typography>
    </Paper>
  );
}
