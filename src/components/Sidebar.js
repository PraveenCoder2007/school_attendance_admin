import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Dashboard,
  School,
  Class,
  Person,
  People,
  FamilyRestroom,
  CheckCircle,
  Assessment,
  Settings,
} from '@mui/icons-material';

const menuItems = [
  { text: 'Dashboard', icon: <Dashboard /> },
  { text: 'Schools', icon: <School /> },
  { text: 'Classes & Sections', icon: <Class /> },
  { text: 'Teachers', icon: <Person /> },
  { text: 'Students', icon: <People /> },
  { text: 'Parents', icon: <FamilyRestroom /> },
  { text: 'Attendance', icon: <CheckCircle /> },
  { text: 'Reports', icon: <Assessment /> },
  { text: 'Settings', icon: <Settings /> },
];

const Sidebar = ({ selected, onSelect }) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
        },
      }}
    >
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={selected === item.text}
              onClick={() => onSelect(item.text)}
            >
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;
