# HMIS - Hospital Management Information System

A comprehensive Hospital Management Information System built with React, Supabase, and Tailwind CSS.

## Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **State Management & Data Fetching**: TanStack React Query v5
- **Backend/Database**: Supabase (PostgreSQL)
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod
- **Routing**: React Router DOM v7
- **Notifications**: React Hot Toast

## Features

- **Dashboard**: Stats overview with charts (employee distribution by role/department)
- **Employee Management**: CRUD operations, search, filter, detail view
- **Shift Management**: Weekly matrix view, add/edit shifts, status tracking
- **Authentication**: Login/Register with Supabase Auth
- **RTL Support**: Full Persian/Farsi language interface
- **Responsive**: Works on mobile, tablet, and desktop

## Prerequisites

- Node.js 18+
- npm 8+
- A Supabase account (free tier works)

## Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `sql/schema.sql`
3. Enable **Auth** > **Settings** > enable email/password sign-up

### 3. Environment Variables

Copy `.env.example` to `.env` and fill in your Supabase credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

You can find these in your Supabase project under **Settings > API**.

### 4. Run the App

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── api/          # Supabase API functions
├── components/
│   ├── auth/     # Auth forms
│   ├── dashboard/ # Dashboard widgets
│   ├── employees/ # Employee components
│   ├── layout/   # Layout, Navbar, ProtectedRoute
│   ├── shifts/   # Shift components
│   └── ui/       # Reusable UI components
├── hooks/        # React Query hooks
├── lib/          # Supabase client
├── pages/        # Route pages
└── utils/        # Constants and helpers
```

## Database Tables

### employees
- `id` UUID (primary key, references auth.users)
- `name`, `last_name`, `national_id`, `phone`, `email`
- `role` (doctor, nurse, admin, hr, staff)
- `department` (icu, emergency, internal, surgery, administration)
- `hire_date`, `status` (active, inactive, on_leave)

### shifts
- `id` UUID (primary key)
- `employee_id` UUID (foreign key to employees)
- `date` DATE
- `shift_type` (morning, evening, night)
- `status` (present, absent, leave)
- Unique constraint on (employee_id, date)
