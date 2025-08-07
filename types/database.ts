export type ProjectStatus = 'Planning' | 'In Progress' | 'On Hold' | 'Completed' // Defines possible project status values

export interface Profile { // Interface for user profile data
  id: string
  full_name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface TimeEntry {
  id: string
  user_id: string
  date: string
  start_time: string
  end_time: string
  duration: string
  description: string | null
  break_time: number
  created_at: string
  updated_at: string
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          created_at: string
          email: string
          name: string | null
          role: 'admin' | 'user' | 'manager'
          avatar_url: string | null
        }
        Insert: {
          id: string
          created_at?: string
          email: string
          name?: string | null
          role?: 'admin' | 'user' | 'manager'
          avatar_url?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          email?: string
          name?: string | null
          role?: 'admin' | 'user' | 'manager'
          avatar_url?: string | null
        }
      },
      employees: {
        Row: {
          user_id: string
          created_at: string
          updated_at: string
          name: string
          email: string
          phone: string
          address: string
          department: string
          position: string
          status: string
          hourly_rate: number | null
          overtime_rate: number | null
          hire_date: string | null
          date_of_birth: string | null
          national_insurance: string
          bank_account: string
          tax_code: string
        }
        Insert: {
          user_id: string
          created_at?: string
          updated_at?: string
          name?: string
          email?: string
          phone?: string
          address?: string
          department?: string
          position?: string
          status?: string
          hourly_rate?: number | null
          overtime_rate?: number | null
          hire_date?: string | null
          date_of_birth?: string | null
          national_insurance?: string
          bank_account?: string
          tax_code?: string
        }
        Update: {
          user_id?: string
          created_at?: string
          updated_at?: string
          name?: string
          email?: string
          phone?: string
          address?: string
          department?: string
          position?: string
          status?: string
          hourly_rate?: number | null
          overtime_rate?: number | null
          hire_date?: string | null
          date_of_birth?: string | null
          national_insurance?: string
          bank_account?: string
          tax_code?: string
        }
      }
    }
  }
}