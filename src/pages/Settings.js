import React from 'react';
import { Container, Typography } from '@mui/material';

const Settings = () => {
  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      <Typography>Configure school settings.</Typography>
    </Container>
  );
};

export default Settings;
