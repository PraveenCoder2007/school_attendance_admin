import React from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
} from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';
import { People, School, CheckCircle, Warning } from '@mui/icons-material';

const attendanceTrendData = [
  { name: 'Mon', attendance: 95 },
  { name: 'Tue', attendance: 92 },
  { name: 'Wed', attendance: 98 },
  { name: 'Thu', attendance: 96 },
  { name: 'Fri', attendance: 94 },
];

const classWiseData = [
  { name: 'Class 1', attendance: 90 },
  { name: 'Class 2', attendance: 95 },
  { name: 'Class 3', attendance: 88 },
  { name: 'Class 4', attendance: 92 },
  { name: 'Class 5', attendance: 97 },
  { name: 'Class 6', attendance: 89 },
];

const Dashboard = () => {
  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3, color: 'primary.main' }}>
        Welcome to School Attendance Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              right: 0,
              width: 100,
              height: 100,
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '50%',
              transform: 'translate(30px, -30px)',
            }
          }}>
            <CardContent sx={{ position: 'relative', zIndex: 1 }}>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 1 }}>
                  <People />
                </Avatar>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Total Students
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600 }}>
                1,250
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                +5% from last month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <CardContent sx={{ position: 'relative', zIndex: 1 }}>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 1 }}>
                  <School />
                </Avatar>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Total Teachers
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600 }}>
                45
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                +2 new this month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <CardContent sx={{ position: 'relative', zIndex: 1 }}>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 1 }}>
                  <CheckCircle />
                </Avatar>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Today Attendance
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600 }}>
                96.8%
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                1,210 present
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{
            background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            color: 'white',
            position: 'relative',
            overflow: 'hidden',
          }}>
            <CardContent sx={{ position: 'relative', zIndex: 1 }}>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', mr: 1 }}>
                  <Warning />
                </Avatar>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Absent Today
                </Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 600 }}>
                40
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                3.2% of total
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', fontWeight: 600 }}>
                Weekly Attendance Trend
              </Typography>
              <Box sx={{ width: '100%', height: 300 }}>
                <LineChart width="100%" height="100%" data={attendanceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #ddd',
                      borderRadius: 8,
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ fill: '#6366f1', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: '#6366f1', strokeWidth: 2 }}
                  />
                </LineChart>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ color: 'primary.main', fontWeight: 600 }}>
                Class-wise Attendance
              </Typography>
              <Box sx={{ width: '100%', height: 300 }}>
                <BarChart width="100%" height="100%" data={classWiseData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #ddd',
                      borderRadius: 8,
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Legend />
                  <Bar
                    dataKey="attendance"
                    fill="#10b981"
                  />
                </BarChart>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
