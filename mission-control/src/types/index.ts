export interface Profile {
  id: string;
  email: string;
  full_name?: string;
  role: 'owner' | 'admin' | 'agent';
  avatar_url?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Pricing {
  id: string;
  name: string;
  name_th?: string;
  description?: string;
  price: number;
  price_type: 'session' | 'monthly' | 'package';
  is_active: boolean;
}

export interface Promotion {
  id: string;
  code: string;
  name: string;
  discount_type: 'percentage' | 'fixed_amount';
  discount_value: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
}

export interface ClassSchedule {
  id: string;
  class_name: string;
  instructor_name: string;
  day_of_week: number;
  start_time: string;
  end_time: string;
  max_capacity: number;
  current_bookings: number;
}

export interface ReplyTemplate {
  id: string;
  name: string;
  category: string;
  content: string;
  content_th?: string;
  language: 'th' | 'en' | 'both';
  is_active: boolean;
  usage_count: number;
}

export interface FileLibrary {
  id: string;
  filename: string;
  original_name: string;
  file_type: string;
  file_size: number;
  mime_type: string;
  storage_path: string;
  public_url?: string;
  category?: string;
  tags?: string[];
  usage_count: number;
  is_active: boolean;
  created_at: string;
}

export interface SOPRule {
  id: string;
  title: string;
  category: string;
  content: string;
  priority: number;
  auto_response_enabled: boolean;
  escalation_required: boolean;
}

export interface Escalation {
  id: string;
  reason: string;
  reason_category: 'policy_risk' | 'uncertain_response' | 'customer_request' | 'technical_error' | 'complaint';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  created_at: string;
}

