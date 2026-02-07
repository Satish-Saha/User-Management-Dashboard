# User Management Dashboard

A React + Vite + Material UI dashboard for managing users with full CRUD operations powered by MockAPI.io. The user form is **schema-driven**, so adding new fields only requires updating a single configuration file.

---

## Tech Stack

- React 18 + Vite
- Material UI (MUI)
- Axios
- React Hook Form + Yup
- MockAPI.io (hosted REST API)

---

## Setup Instructions

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure MockAPI endpoint**

   - In `src/api/userApi.js`, replace the placeholder/base URL with your MockAPI collection URL, for example:

     ```js
     // src/api/userApi.js
     const API_BASE_URL = 'https://YOUR_PROJECT_ID.mockapi.io/users';
     ```

   - Ensure you have a `users` resource defined in your MockAPI project.

3. **Run the app in development**

   ```bash
   npm run dev
   ```

   Open the URL shown in the terminal (by default `http://localhost:5173`).

4. **Build for production**

   ```bash
   npm run build
   ```

   The built files will be output to the `dist/` folder, which can be deployed to Netlify, Vercel, or any static host.

---

## Schema-Driven Form: Adding New Fields

The user form and table are **driven by a shared field configuration** defined in:

- `src/config/userFields.js`

Example (existing fields):

```js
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
```

### How to add a new field

1. **Add a new field object** to `userFields`.

   Example: add Date of Birth

   ```js
   {
     name: 'dob',
     label: 'Date of Birth',
     type: 'date',
     required: false,
     grid: 6,
   }
   ```

   Or Address:

   ```js
   {
     name: 'address',
     label: 'Address',
     type: 'text',
     required: false,
     grid: 12,
   }
   ```

2. **No changes are needed** in the form or table components:

   - `UserForm.jsx` dynamically renders inputs by mapping over `userFields`.
   - `UserTable.jsx` dynamically renders table columns by mapping over `userFields`.
   - Validation is generated from `userFields` using Yup based on the `type`, `required`, and optional `validation` properties.

3. **Optional validation rules**

   - `type: 'email'` applies email format validation.
   - `type: 'tel'` + `validation.length` enforces digit-only phone numbers with a fixed length.
   - Other types default to simple string validation.

Adding or removing fields is therefore a single-point change in `userFields.js`.

---

## Assumptions & Design Decisions

- **Backend**
  - Uses MockAPI.io as the backend; no custom server is included.
  - All CRUD operations are performed directly from the frontend using Axios.

- **User model**
  - Core fields: `firstName`, `lastName`, `phone`, `email`.
  - Additional fields can be defined via `userFields.js` without changing component logic.

- **Form & Validation**
  - React Hook Form handles form state and submission.
  - Yup validation schema is built programmatically from `userFields`.

- **UI/UX**
  - Clean, light admin layout using Material UI.
  - Form sits above a responsive table.
  - Edit fills the form with the selected user; submit toggles between **Add User** and **Update User**.
  - Basic loading and error feedback via MUI components (alerts, text placeholders, snackbar notifications).

- **Deployment**
  - Designed for static hosting (Vercel, Netlify, etc.).
  - Because MockAPI is a hosted REST API, no additional backend deployment is required.

---