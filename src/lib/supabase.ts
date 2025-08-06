import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://hvksogfjabdkjqjbxaze.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh2a3NvZ2ZqYWJka2pxamJ4YXplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1MDI5MDcsImV4cCI6MjA3MDA3ODkwN30.8q_U_lVZK0nygrvklKYNpufkLk_aOJQYUF1f1SlLUvM'

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase URL or Anon Key')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
