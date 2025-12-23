import React from 'react';
import { Container, Typography } from '@mui/material';

const Reports = () => {
  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Reports
      </Typography>
      <Typography>Generate and view reports.</Typography>
    </Container>
  );
};

export default Reports;
