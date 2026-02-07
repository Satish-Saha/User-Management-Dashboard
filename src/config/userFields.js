export const userFields = [
  {
    name: 'firstName',
    label: 'First Name',
    type: 'text',
    required: true,
    grid: 6,
  },
  {
    name: 'lastName',
    label: 'Last Name',
    type: 'text',
    required: true,
    grid: 6,
  },
  {
    name: 'phone',
    label: 'Phone Number',
    type: 'tel',
    required: true,
    grid: 6,
    validation: {
      length: 10,
    },
  },
  {
    name: 'email',
    label: 'Email Address',
    type: 'email',
    required: true,
    grid: 6,
  },
];
