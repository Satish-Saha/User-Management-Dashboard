import React from 'react';
import {
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Tooltip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { userFields } from '../config/userFields';

function UserTable({ users, onEdit, onDelete, isLoading }) {
  return (
    <TableContainer
      component={Paper}
      sx={{
        backgroundColor: 'background.paper',
        borderRadius: 2,
        overflow: 'hidden',
        boxShadow: 1,
      }}
    >
      <Table size="small">
        <TableHead>
          <TableRow>
            {userFields.map((field) => (
              <TableCell key={field.name}>{field.label}</TableCell>
            ))}
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isLoading ? (
            <TableRow>
              <TableCell colSpan={userFields.length + 1} align="center">
                <Typography variant="body2">Loading users...</Typography>
              </TableCell>
            </TableRow>
          ) : users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={userFields.length + 1} align="center">
                <Typography variant="body2">No users found.</Typography>
              </TableCell>
            </TableRow>
          ) : (
            users.map((user, index) => (
              <TableRow
                key={user.id}
                hover
                sx={{
                  backgroundColor:
                    index % 2 === 0 ? 'rgba(248,250,252,0.9)' : 'rgba(241,245,249,0.9)',
                }}
              >
                {userFields.map((field) => (
                  <TableCell key={field.name}>
                    {user[field.name] || ''}
                  </TableCell>
                ))}
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton
                      color="primary"
                      size="small"
                      onClick={() => onEdit(user)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      color="error"
                      size="small"
                      onClick={() => onDelete(user.id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default UserTable;
