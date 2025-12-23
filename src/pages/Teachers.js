import React from 'react';
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Chip,
  Avatar,
  Box,
} from '@mui/material';
import { Edit, Delete, Email, Phone } from '@mui/icons-material';

const mockTeachers = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@school.edu',
    phone: '+1-555-0123',
    assignedClass: 'Mathematics 10A',
    status: 'Active',
    avatar: 'SJ',
  },
  {
    id: 2,
    name: 'Mr. Michael Chen',
    email: 'michael.chen@school.edu',
    phone: '+1-555-0124',
    assignedClass: 'Physics 11B',
    status: 'Active',
    avatar: 'MC',
  },
  {
    id: 3,
    name: 'Ms. Emily Rodriguez',
    email: 'emily.rodriguez@school.edu',
    phone: '+1-555-0125',
    assignedClass: 'English Literature 9A',
    status: 'Active',
    avatar: 'ER',
  },
  {
    id: 4,
    name: 'Mr. David Thompson',
    email: 'david.thompson@school.edu',
    phone: '+1-555-0126',
    assignedClass: 'Chemistry 12A',
    status: 'On Leave',
    avatar: 'DT',
  },
  {
    id: 5,
    name: 'Mrs. Lisa Park',
    email: 'lisa.park@school.edu',
    phone: '+1-555-0127',
    assignedClass: 'Biology 10B',
    status: 'Active',
    avatar: 'LP',
  },
];

const Teachers = () => {
  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 600 }}>
          Teachers Management
        </Typography>
        <Button variant="contained" size="large">
          Add New Teacher
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.main' }}>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Teacher</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Contact</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Assigned Class</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockTeachers.map((teacher) => (
              <TableRow key={teacher.id} hover>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                      {teacher.avatar}
                    </Avatar>
                    <Box>
                      <Typography variant="body1" fontWeight={500}>
                        {teacher.name}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Box>
                    <Box display="flex" alignItems="center" mb={0.5}>
                      <Email sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {teacher.email}
                      </Typography>
                    </Box>
                    <Box display="flex" alignItems="center">
                      <Phone sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {teacher.phone}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {teacher.assignedClass}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={teacher.status}
                    color={teacher.status === 'Active' ? 'success' : 'warning'}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Button size="small" sx={{ mr: 1 }}>
                    <Edit fontSize="small" />
                  </Button>
                  <Button size="small" color="error">
                    <Delete fontSize="small" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Teachers;
