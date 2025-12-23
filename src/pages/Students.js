import React, { useState } from 'react';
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  InputAdornment,
} from '@mui/material';
import { Edit, Delete, Search, Upload, Add } from '@mui/icons-material';

const mockStudents = [
  {
    id: 1,
    rollNo: 'ST001',
    name: 'Alice Johnson',
    parentName: 'Robert Johnson',
    class: '10A',
    section: 'A',
    status: 'Active',
    avatar: 'AJ',
  },
  {
    id: 2,
    rollNo: 'ST002',
    name: 'Bob Smith',
    parentName: 'Mary Smith',
    class: '9B',
    section: 'B',
    status: 'Active',
    avatar: 'BS',
  },
  {
    id: 3,
    rollNo: 'ST003',
    name: 'Charlie Brown',
    parentName: 'Linda Brown',
    class: '11A',
    section: 'A',
    status: 'Active',
    avatar: 'CB',
  },
  {
    id: 4,
    rollNo: 'ST004',
    name: 'Diana Prince',
    parentName: 'Steve Prince',
    class: '10B',
    section: 'B',
    status: 'Active',
    avatar: 'DP',
  },
  {
    id: 5,
    rollNo: 'ST005',
    name: 'Edward Norton',
    parentName: 'Sarah Norton',
    class: '9A',
    section: 'A',
    status: 'Inactive',
    avatar: 'EN',
  },
];

const Students = () => {
  const [school, setSchool] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [section, setSection] = useState('');
  const [search, setSearch] = useState('');

  const filteredStudents = mockStudents.filter(student => {
    return (
      (school === '' || student.class.includes(school)) &&
      (classFilter === '' || student.class === classFilter) &&
      (section === '' || student.section === section) &&
      (search === '' || student.name.toLowerCase().includes(search.toLowerCase()))
    );
  });

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" sx={{ color: 'primary.main', fontWeight: 600 }}>
          Students Management
        </Typography>
        <Box>
          <Button variant="outlined" startIcon={<Upload />} sx={{ mr: 1 }}>
            Bulk Upload
          </Button>
          <Button variant="contained" startIcon={<Add />}>
            Add Student
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <Box display="flex" gap={2} mb={3} flexWrap="wrap">
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>School</InputLabel>
          <Select value={school} onChange={(e) => setSchool(e.target.value)} label="School">
            <MenuItem value="">All Schools</MenuItem>
            <MenuItem value="Green Valley">Green Valley High</MenuItem>
            <MenuItem value="Blue Ridge">Blue Ridge Academy</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Class</InputLabel>
          <Select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} label="Class">
            <MenuItem value="">All Classes</MenuItem>
            <MenuItem value="9A">9A</MenuItem>
            <MenuItem value="9B">9B</MenuItem>
            <MenuItem value="10A">10A</MenuItem>
            <MenuItem value="10B">10B</MenuItem>
            <MenuItem value="11A">11A</MenuItem>
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Section</InputLabel>
          <Select value={section} onChange={(e) => setSection(e.target.value)} label="Section">
            <MenuItem value="">All Sections</MenuItem>
            <MenuItem value="A">A</MenuItem>
            <MenuItem value="B">B</MenuItem>
          </Select>
        </FormControl>
        <TextField
          size="small"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ minWidth: 200 }}
        />
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.main' }}>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Roll No</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Student</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Parent</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Class</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student.id} hover>
                <TableCell>
                  <Typography variant="body2" fontWeight={500}>
                    {student.rollNo}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <Avatar sx={{ mr: 2, bgcolor: 'secondary.main' }}>
                      {student.avatar}
                    </Avatar>
                    <Typography variant="body1" fontWeight={500}>
                      {student.name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {student.parentName}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={`${student.class} - ${student.section}`}
                    size="small"
                    variant="outlined"
                  />
                </TableCell>
                <TableCell>
                  <Chip
                    label={student.status}
                    color={student.status === 'Active' ? 'success' : 'error'}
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

      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        Showing {filteredStudents.length} of {mockStudents.length} students
      </Typography>
    </Container>
  );
};

export default Students;
