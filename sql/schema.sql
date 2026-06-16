-- ============================================================
-- HMIS - Hospital Management Information System
-- Database Schema for Supabase (PostgreSQL)
-- ============================================================

-- 1. Employees table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS employees (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  national_id VARCHAR(10) UNIQUE NOT NULL,
  phone VARCHAR(15) NOT NULL,
  email TEXT UNIQUE NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('doctor', 'nurse', 'admin', 'hr', 'staff')),
  department VARCHAR(30) NOT NULL CHECK (department IN ('icu', 'emergency', 'internal', 'surgery', 'administration')),
  hire_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'on_leave')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Shifts table
CREATE TABLE IF NOT EXISTS shifts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  shift_type VARCHAR(20) NOT NULL CHECK (shift_type IN ('morning', 'evening', 'night')),
  status VARCHAR(20) NOT NULL DEFAULT 'present' CHECK (status IN ('present', 'absent', 'leave')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (employee_id, date)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_shifts_employee_id ON shifts(employee_id);
CREATE INDEX IF NOT EXISTS idx_shifts_date ON shifts(date);
CREATE INDEX IF NOT EXISTS idx_employees_role ON employees(role);
CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department);
CREATE INDEX IF NOT EXISTS idx_employees_status ON employees(status);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_employees_updated_at
  BEFORE UPDATE ON employees
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER trigger_shifts_updated_at
  BEFORE UPDATE ON shifts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- SEED DATA
-- ============================================================

-- First, create auth users (these would normally be created via Supabase Auth UI or signup)
-- For seed data, we'll use fixed UUIDs and insert directly
-- NOTE: In production, use supabase.auth.admin.createUser() or the signup flow

-- Insert employees (these IDs are example UUIDs - in production they come from auth.users)
INSERT INTO employees (id, name, last_name, national_id, phone, email, role, department, hire_date, status) VALUES
  ('a0000000-0000-0000-0000-000000000001', 'علی', 'محمدی', '0012345678', '09121111111', 'ali.mohammadi@hospital.com', 'doctor', 'emergency', '2023-01-15', 'active'),
  ('a0000000-0000-0000-0000-000000000002', 'مریم', 'احمدی', '0012345679', '09122222222', 'maryam.ahmadi@hospital.com', 'nurse', 'icu', '2023-03-20', 'active'),
  ('a0000000-0000-0000-0000-000000000003', 'رضا', 'کریمی', '0012345680', '09123333333', 'reza.karimi@hospital.com', 'admin', 'administration', '2022-06-01', 'active'),
  ('a0000000-0000-0000-0000-000000000004', 'سارا', 'حسینی', '0012345681', '09124444444', 'sara.hosseini@hospital.com', 'hr', 'administration', '2023-09-10', 'active'),
  ('a0000000-0000-0000-0000-000000000005', 'امیر', 'جعفری', '0012345682', '09125555555', 'amir.jafari@hospital.com', 'nurse', 'surgery', '2024-02-14', 'active'),
  ('a0000000-0000-0000-0000-000000000006', 'زهرا', 'موسوی', '0012345683', '09126666666', 'zahra.mousavi@hospital.com', 'doctor', 'internal', '2023-11-05', 'active'),
  ('a0000000-0000-0000-0000-000000000007', 'حسین', 'رضایی', '0012345684', '09127777777', 'hossein.rezaii@hospital.com', 'staff', 'administration', '2024-05-01', 'inactive');

-- Get current week Monday as reference (adjust as needed)
-- Shifts for the current week
INSERT INTO shifts (employee_id, date, shift_type, status) VALUES
  ('a0000000-0000-0000-0000-000000000001', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 0, 'morning', 'present'),
  ('a0000000-0000-0000-0000-000000000001', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 1, 'evening', 'present'),
  ('a0000000-0000-0000-0000-000000000002', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 0, 'night', 'present'),
  ('a0000000-0000-0000-0000-000000000002', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 2, 'morning', 'present'),
  ('a0000000-0000-0000-0000-000000000003', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 0, 'morning', 'present'),
  ('a0000000-0000-0000-0000-000000000003', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 3, 'morning', 'leave'),
  ('a0000000-0000-0000-0000-000000000004', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 1, 'evening', 'present'),
  ('a0000000-0000-0000-0000-000000000005', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 0, 'night', 'present'),
  ('a0000000-0000-0000-0000-000000000005', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 4, 'morning', 'absent'),
  ('a0000000-0000-0000-0000-000000000006', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 2, 'evening', 'present'),
  ('a0000000-0000-0000-0000-000000000006', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 5, 'morning', 'present');

-- Shifts for the next week
INSERT INTO shifts (employee_id, date, shift_type, status) VALUES
  ('a0000000-0000-0000-0000-000000000001', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 7, 'morning', 'present'),
  ('a0000000-0000-0000-0000-000000000001', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 8, 'night', 'present'),
  ('a0000000-0000-0000-0000-000000000002', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 7, 'evening', 'present'),
  ('a0000000-0000-0000-0000-000000000002', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 9, 'morning', 'present'),
  ('a0000000-0000-0000-0000-000000000003', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 7, 'morning', 'present'),
  ('a0000000-0000-0000-0000-000000000004', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 8, 'evening', 'leave'),
  ('a0000000-0000-0000-0000-000000000005', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 7, 'night', 'present'),
  ('a0000000-0000-0000-0000-000000000005', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 11, 'morning', 'present'),
  ('a0000000-0000-0000-0000-000000000006', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 9, 'evening', 'present'),
  ('a0000000-0000-0000-0000-000000000006', CURRENT_DATE + (6 - EXTRACT(DOW FROM CURRENT_DATE)::integer) + 12, 'morning', 'absent');

-- ============================================================
-- Row Level Security (RLS) Policies
-- ============================================================

-- Enable RLS
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE shifts ENABLE ROW LEVEL SECURITY;

-- Employees policies
CREATE POLICY "Employees can view all employees"
  ON employees FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Employees can insert their own record"
  ON employees FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can update any employee"
  ON employees FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can delete employees"
  ON employees FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Shifts policies
CREATE POLICY "Authenticated users can view shifts"
  ON shifts FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert shifts"
  ON shifts FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update shifts"
  ON shifts FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Admins can delete shifts"
  ON shifts FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM employees WHERE id = auth.uid() AND role = 'admin'
    )
  );
