import React, { useState } from 'react';
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';

const dummySchools = [
  { id: 1, name: 'Green Valley High School', city: 'New York', status: 'Active' },
  { id: 2, name: 'Blue Ridge Academy', city: 'California', status: 'Active' },
  { id: 3, name: 'Sunset Elementary', city: 'Texas', status: 'Inactive' },
];

const Schools = () => {
  const [schools, setSchools] = useState(dummySchools);
  const [open, setOpen] = useState(false);
  const [newSchool, setNewSchool] = useState({ name: '', city: '', status: 'Active' });

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleAdd = () => {
    setSchools([...schools, { ...newSchool, id: schools.length + 1 }]);
    setNewSchool({ name: '', city: '', status: 'Active' });
    handleClose();
  };

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Schools
      </Typography>
      <Button variant="contained" onClick={handleOpen} sx={{ mb: 2 }}>
        Add School
      </Button>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>School Name</TableCell>
              <TableCell>City</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {schools.map((school) => (
              <TableRow key={school.id}>
                <TableCell>{school.name}</TableCell>
                <TableCell>{school.city}</TableCell>
                <TableCell>{school.status}</TableCell>
                <TableCell>
                  <Button size="small">Edit</Button>
                  <Button size="small" color="error">Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add New School</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="School Name"
            fullWidth
            variant="standard"
            value={newSchool.name}
            onChange={(e) => setNewSchool({ ...newSchool, name: e.target.value })}
          />
          <TextField
            margin="dense"
            label="City"
            fullWidth
            variant="standard"
            value={newSchool.city}
            onChange={(e) => setNewSchool({ ...newSchool, city: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleAdd}>Add</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Schools;
