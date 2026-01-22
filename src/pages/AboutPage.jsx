import { Paper, Typography } from '@mui/material';

export default function AboutPage() {
  return (
    <Paper sx={{ p: 2 }}>
      <Typography
        variant='h4'
        sx={{ mb: 1 }}
      >
        About
      </Typography>
      <Typography variant='body1'>
        A simple heroes explorer built with React, Router, and MUI.
      </Typography>
    </Paper>
  );
}
