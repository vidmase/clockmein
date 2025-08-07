export interface TimeEntry {
  id: string
  user_id: string
  project_id?: string
  date: string
  start_time: string
  end_time: string
  break_time: number
  duration: string
  description?: string
  created_at?: string
  updated_at?: string
} 