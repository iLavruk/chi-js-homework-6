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
      <Typography>Перейди в Heroes, щоб побачити таблицю.</Typography>
    </Paper>
  );
}
