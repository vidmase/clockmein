export interface TimeEntry {
  id: string
  user_id: string
  date: string
  start_time: string
  end_time: string
  break_time: number
  duration: string
  description?: string
  project_id?: string
  created_at?: string
  updated_at?: string
} 