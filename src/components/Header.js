import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
} from '@mui/material';
import { Logout } from '@mui/icons-material';

const Header = ({ title }) => {
  return (
    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar>
        <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
          {title}
        </Typography>
        <Avatar sx={{ mr: 1 }}>A</Avatar>
        <Typography variant="body1" sx={{ mr: 2 }}>Admin User</Typography>
        <IconButton color="inherit">
          <Logout />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
