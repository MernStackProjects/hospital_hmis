export const ROLES = [
  { value: 'doctor', label: 'پزشک' },
  { value: 'nurse', label: 'پرستار' },
  { value: 'admin', label: 'مدیر' },
  { value: 'hr', label: 'منابع انسانی' },
  { value: 'staff', label: 'کارمند' },
]

export const DEPARTMENTS = [
  { value: 'icu', label: 'ICU' },
  { value: 'emergency', label: 'اورژانس' },
  { value: 'internal', label: 'داخلی' },
  { value: 'surgery', label: 'جراحی' },
  { value: 'administration', label: 'اداری' },
]

export const STATUSES = [
  { value: 'active', label: 'فعال' },
  { value: 'inactive', label: 'غیرفعال' },
  { value: 'on_leave', label: 'در مرخصی' },
]

export const SHIFT_TYPES = [
  { value: 'morning', label: 'صبح', color: 'bg-morning' },
  { value: 'evening', label: 'عصر', color: 'bg-evening' },
  { value: 'night', label: 'شب', color: 'bg-night' },
]

export const SHIFT_STATUSES = [
  { value: 'present', label: 'حاضر', color: 'bg-green-500' },
  { value: 'absent', label: 'غایب', color: 'bg-absent' },
  { value: 'leave', label: 'مرخصی', color: 'bg-leave' },
]

export const WEEKDAYS = [
  { key: 'saturday', label: 'شنبه' },
  { key: 'sunday', label: 'یکشنبه' },
  { key: 'monday', label: 'دوشنبه' },
  { key: 'tuesday', label: 'سه‌شنبه' },
  { key: 'wednesday', label: 'چهارشنبه' },
  { key: 'thursday', label: 'پنجشنبه' },
]

export const MAX_SHIFTS_PER_MONTH = 4
