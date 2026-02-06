import { createClient } from '@supabase/supabase-js'

// These values come from the .env file.
// Vite makes any variable starting with VITE_ available via import.meta.env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Create and export the Supabase client — this is the object we use
// to read from and write to the database.
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
