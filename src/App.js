import React, { useState } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import { Box, CssBaseline } from '@mui/material';
import theme from './theme';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Schools from './pages/Schools';
import ClassesSections from './pages/ClassesSections';
import Teachers from './pages/Teachers';
import Students from './pages/Students';
import Parents from './pages/Parents';
import Attendance from './pages/Attendance';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

const App = () => {
  const [selectedPage, setSelectedPage] = useState('Dashboard');

  const renderPage = () => {
    switch (selectedPage) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Schools':
        return <Schools />;
      case 'Classes & Sections':
        return <ClassesSections />;
      case 'Teachers':
        return <Teachers />;
      case 'Students':
        return <Students />;
      case 'Parents':
        return <Parents />;
      case 'Attendance':
        return <Attendance />;
      case 'Reports':
        return <Reports />;
      case 'Settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <Header title="School Attendance Admin Portal" />
        <Sidebar selected={selectedPage} onSelect={setSelectedPage} />
        <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
          {renderPage()}
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;
