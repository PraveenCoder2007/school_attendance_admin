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
  Card,
  CardContent,
} from '@mui/material';
import { CheckCircle, Cancel, Schedule, Today } from '@mui/icons-material';

const mockAttendance = [
  {
    id: 1,
    rollNo: 'ST001',
    name: 'Alice Johnson',
    status: 'Present',
    time: '08:30 AM',
    avatar: 'AJ',
  },
  {
    id: 2,
    rollNo: 'ST002',
    name: 'Bob Smith',
    status: 'Present',
    time: '08:32 AM',
    avatar: 'BS',
  },
  {
    id: 3,
    rollNo: 'ST003',
    name: 'Charlie Brown',
    status: 'Late',
    time: '08:45 AM',
    avatar: 'CB',
  },
  {
    id: 4,
    rollNo: 'ST004',
    name: 'Diana Prince',
    status: 'Absent',
    time: '-',
    avatar: 'DP',
  },
  {
    id: 5,
    rollNo: 'ST005',
    name: 'Edward Norton',
    status: 'Present',
    time: '08:28 AM',
    avatar: 'EN',
  },
];

const Attendance = () => {
  const [date, setDate] = useState('2023-12-23');
  const [classFilter, setClassFilter] = useState('10A');
  const [section, setSection] = useState('A');

  const getStatusColor = (status) => {
    switch (status) {
      case 'Present': return 'success';
      case 'Late': return 'warning';
      case 'Absent': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Present': return <CheckCircle fontSize="small" />;
      case 'Late': return <Schedule fontSize="small" />;
      case 'Absent': return <Cancel fontSize="small" />;
      default: return null;
    }
  };

  const presentCount = mockAttendance.filter(s => s.status === 'Present').length;
  const lateCount = mockAttendance.filter(s => s.status === 'Late').length;
  const absentCount = mockAttendance.filter(s => s.status === 'Absent').length;
  const attendancePercentage = ((presentCount + lateCount) / mockAttendance.length * 100).toFixed(1);

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ color: 'primary.main', fontWeight: 600 }}>
        Attendance Management
      </Typography>

      {/* Summary Cards */}
      <Box display="flex" gap={2} mb={3} flexWrap="wrap">
        <Card sx={{ minWidth: 120, background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: 'white' }}>
          <CardContent sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h4" fontWeight={600}>
              {presentCount}
            </Typography>
            <Typography variant="body2">Present</Typography>
          </CardContent>
        </Card>
        <Card sx={{ minWidth: 120, background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', color: 'white' }}>
          <CardContent sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h4" fontWeight={600}>
              {lateCount}
            </Typography>
            <Typography variant="body2">Late</Typography>
          </CardContent>
        </Card>
        <Card sx={{ minWidth: 120, background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)', color: 'white' }}>
          <CardContent sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h4" fontWeight={600}>
              {absentCount}
            </Typography>
            <Typography variant="body2">Absent</Typography>
          </CardContent>
        </Card>
        <Card sx={{ minWidth: 120, background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)', color: 'white' }}>
          <CardContent sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h4" fontWeight={600}>
              {attendancePercentage}%
            </Typography>
            <Typography variant="body2">Overall</Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Filters */}
      <Box display="flex" gap={2} mb={3} flexWrap="wrap" alignItems="center">
        <TextField
          type="date"
          label="Date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          size="small"
          InputLabelProps={{ shrink: true }}
        />
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <InputLabel>Class</InputLabel>
          <Select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} label="Class">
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
            <MenuItem value="A">A</MenuItem>
            <MenuItem value="B">B</MenuItem>
          </Select>
        </FormControl>
        <Button variant="contained" startIcon={<Today />}>
          Mark Attendance
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 3 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: 'primary.main' }}>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Roll No</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Student</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Status</TableCell>
              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockAttendance.map((student) => (
              <TableRow key={student.id} hover>
                <TableCell>
                  <Typography variant="body2" fontWeight={500}>
                    {student.rollNo}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center">
                    <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                      {student.avatar}
                    </Avatar>
                    <Typography variant="body1" fontWeight={500}>
                      {student.name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    icon={getStatusIcon(student.status)}
                    label={student.status}
                    color={getStatusColor(student.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" color="text.secondary">
                    {student.time}
                  </Typography>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Attendance;
