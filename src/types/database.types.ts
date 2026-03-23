export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      fitness_plans: {
        Row: {
          created_at: string | null
          id: string
          pdf_url: string
          plan_summary: Json | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          pdf_url: string
          plan_summary?: Json | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          pdf_url?: string
          plan_summary?: Json | null
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          fitness_data: Json | null
          full_name: string | null
          id: string
          onboarding_completed: boolean | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          fitness_data?: Json | null
          full_name?: string | null
          id: string
          onboarding_completed?: boolean | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          fitness_data?: Json | null
          full_name?: string | null
          id?: string
          onboarding_completed?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
  }
}
