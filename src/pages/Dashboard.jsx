import React, { useEffect, useState, useCallback } from 'react';
import {
  Alert,
  AppBar,
  Box,
  Container,
  Snackbar,
  Toolbar,
  Typography,
} from '@mui/material';
import UserForm from '../components/UserForm.jsx';
import UserTable from '../components/UserTable.jsx';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from '../api/userApi.js';

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notification, setNotification] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSubmitUser = async (formData) => {
    setSubmitting(true);
    setError('');
    try {
      if (selectedUser?.id) {
        await updateUser(selectedUser.id, formData);
        setNotification('User updated successfully');
      } else {
        await createUser(formData);
        setNotification('User created successfully');
      }
      setSelectedUser(null);
      await fetchUsers();
    } catch (err) {
      setError('Operation failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
  };

  const handleCancelEdit = () => {
    setSelectedUser(null);
  };

  const handleDeleteUser = async (id) => {
    setSubmitting(true);
    setError('');
    try {
      await deleteUser(id);
      setNotification('User deleted successfully');
      await fetchUsers();
    } catch (err) {
      setError('Failed to delete user. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseNotification = () => {
    setNotification('');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <AppBar position="static" elevation={1} color="primary">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            User Management Dashboard
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            React · MUI · MockAPI
          </Typography>
        </Toolbar>
      </AppBar>

      <Container
        maxWidth="lg"
        sx={{
          py: 4,
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{ mb: 1, color: 'text.primary' }}
        >
          Users
        </Typography>
        <Typography
          variant="body2"
          sx={{ mb: 2, color: 'text.secondary', maxWidth: 520 }}
        >
          Manage your user list: create, edit, and remove users in real time.
        </Typography>

        {error && (
          <Alert
            severity="error"
            sx={{ mb: 2 }}
            onClose={() => setError('')}
          >
            {error}
          </Alert>
        )}

        <UserForm
          onSubmit={handleSubmitUser}
          selectedUser={selectedUser}
          onCancelEdit={handleCancelEdit}
          isSubmitting={submitting}
        />

        <UserTable
          users={users}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
          isLoading={loading}
        />

        <Snackbar
          open={Boolean(notification)}
          autoHideDuration={3000}
          onClose={handleCloseNotification}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            onClose={handleCloseNotification}
            severity="success"
            variant="filled"
            sx={{ width: '100%' }}
          >
            {notification}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}

export default Dashboard;
