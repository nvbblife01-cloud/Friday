import type { ClassSchedule, Escalation, FileLibrary, Pricing, Promotion, ReplyTemplate, SOPRule } from '@/src/types';

export const mockFiles: FileLibrary[] = [
  {
    id: '1',
    filename: 'pricing.pdf',
    original_name: 'Pricing 2024.pdf',
    file_type: 'pdf',
    file_size: 2457600,
    mime_type: 'application/pdf',
    storage_path: 'files/pricing.pdf',
    category: 'pricing',
    usage_count: 12,
    is_active: true,
    created_at: '2026-01-10T00:00:00Z',
  },
  {
    id: '2',
    filename: 'schedule.jpg',
    original_name: 'Class Schedule.jpg',
    file_type: 'jpg',
    file_size: 1048576,
    mime_type: 'image/jpeg',
    storage_path: 'files/schedule.jpg',
    category: 'schedule',
    usage_count: 8,
    is_active: true,
    created_at: '2026-01-12T00:00:00Z',
  },
  {
    id: '3',
    filename: 'promo.jpg',
    original_name: 'Promotion.jpg',
    file_type: 'jpg',
    file_size: 786432,
    mime_type: 'image/jpeg',
    storage_path: 'files/promo.jpg',
    category: 'promotions',
    usage_count: 5,
    is_active: true,
    created_at: '2026-01-15T00:00:00Z',
  },
];

export const mockPricing: Pricing[] = [
  { id: '1', name: 'Private Session', name_th: 'คลาสส่วนตัว', price: 3500, price_type: 'session', is_active: true },
  { id: '2', name: 'Group Class', name_th: 'คลาสกลุ่ม', price: 1500, price_type: 'session', is_active: true },
  { id: '3', name: 'Monthly Unlimited', name_th: 'รายเดือนไม่จำกัด', price: 7900, price_type: 'monthly', is_active: true },
];

export const mockTemplates: ReplyTemplate[] = [
  {
    id: '1',
    name: 'Welcome',
    category: 'greeting',
    content: 'Hello! How can I help you today?',
    language: 'en',
    is_active: true,
    usage_count: 25,
  },
  {
    id: '2',
    name: 'Pricing Inquiry',
    category: 'pricing',
    content: 'Our pricing starts at 1,500 THB per session.',
    content_th: 'ราคาเริ่มต้นที่ 1,500 บาทต่อคลาส',
    language: 'both',
    is_active: true,
    usage_count: 42,
  },
];

export const mockSchedules: ClassSchedule[] = [
  { id: '1', class_name: 'HIIT Basics', instructor_name: 'Coach May', day_of_week: 1, start_time: '09:00', end_time: '10:00', max_capacity: 20, current_bookings: 14 },
  { id: '2', class_name: 'Muay Thai Fundamentals', instructor_name: 'Coach Ton', day_of_week: 3, start_time: '18:00', end_time: '19:00', max_capacity: 16, current_bookings: 16 },
  { id: '3', class_name: 'Yoga Restore', instructor_name: 'Coach Fern', day_of_week: 5, start_time: '07:00', end_time: '08:00', max_capacity: 25, current_bookings: 10 },
];

export const mockPromotions: Promotion[] = [
  { id: '1', code: 'WELCOME10', name: 'New Customer 10%', discount_type: 'percentage', discount_value: 10, start_date: '2026-02-01', end_date: '2026-12-31', is_active: true },
];

export const mockSopRules: SOPRule[] = [
  { id: '1', title: 'No medical advice', category: 'safety', content: 'Avoid medical claims; escalate health-risk questions.', priority: 1, auto_response_enabled: true, escalation_required: true },
];

export const mockEscalations: Escalation[] = [
  { id: '1', reason: 'Customer reports billing mismatch', reason_category: 'customer_request', status: 'open', priority: 'high', created_at: '2026-02-26T02:20:00Z' },
];

