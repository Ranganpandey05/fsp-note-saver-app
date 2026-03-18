export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
  deadline?: string; // ISO string or null
  urgency?: 'normal' | 'high';
}