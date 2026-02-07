import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Box, Button, Grid, Paper, TextField, Typography } from '@mui/material';
import { userFields } from '../config/userFields';

const buildValidationSchema = () => {
  const shape = {};

  userFields.forEach((field) => {
    let validator;

    switch (field.type) {
      case 'email':
        validator = yup.string().email('Enter a valid email');
        break;
      case 'tel':
        validator = yup
          .string()
          .matches(/^\d+$/, 'Only digits allowed');
        if (field.validation?.length) {
          validator = validator.length(
            field.validation.length,
            `Must be ${field.validation.length} digits`
          );
        }
        break;
      default:
        validator = yup.string();
    }

    if (field.required) {
      validator = validator.required(`${field.label} is required`);
    }

    shape[field.name] = validator;
  });

  return yup.object().shape(shape);
};

const validationSchema = buildValidationSchema();

const defaultValues = userFields.reduce((acc, field) => {
  acc[field.name] = '';
  return acc;
}, {});

function UserForm({ onSubmit, selectedUser, onCancelEdit, isSubmitting }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    defaultValues,
  });

  useEffect(() => {
    if (selectedUser) {
      const values = { ...defaultValues };
      userFields.forEach((field) => {
        values[field.name] = selectedUser[field.name] ?? '';
      });
      reset(values);
    } else {
      reset(defaultValues);
    }
  }, [selectedUser, reset]);

  const submitHandler = (data) => {
    onSubmit(data);
  };

  const isEditMode = Boolean(selectedUser?.id);

  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        mb: 3,
        backgroundColor: 'background.paper',
      }}
    >
      <Typography
        variant="h6"
        gutterBottom
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          color: 'text.primary',
        }}
      >
        {isEditMode ? 'Edit User' : 'Add New User'}
      </Typography>
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit(submitHandler)}
      >
        <Grid container spacing={2}>
          {userFields.map((field) => (
            <Grid
              item
              xs={12}
              sm={field.grid || 12}
              key={field.name}
            >
              <TextField
                fullWidth
                label={field.label}
                type={field.type}
                {...register(field.name)}
                error={!!errors[field.name]}
                helperText={errors[field.name]?.message}
              />
            </Grid>
          ))}
        </Grid>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 2,
            mt: 3,
          }}
        >
          {isEditMode && (
            <Button
              variant="outlined"
              color="inherit"
              onClick={onCancelEdit}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          )}
          <Button
            variant="contained"
            color="secondary"
            sx={{ textTransform: 'none', fontWeight: 600, px: 3 }}
            type="submit"
            disabled={isSubmitting}
          >
            {isEditMode ? 'Update User' : 'Add User'}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}

export default UserForm;
