import React from 'react';
import { Container, Typography } from '@mui/material';

const ClassesSections = () => {
  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Classes & Sections
      </Typography>
      <Typography>Manage classes and sections.</Typography>
    </Container>
  );
};

export default ClassesSections;
