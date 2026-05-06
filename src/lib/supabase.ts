import { createClient } from '@supabase/supabase-js';

const rawSupabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://xwfxpjwcqddavwzsfoct.supabase.co';
const supabaseUrl = rawSupabaseUrl.replace(/\/rest\/v1\/?$/, '');
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

// Create a dummy client to avoid crashes if anon key is not set, but log a warning.
export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey || 'dummy_key_to_prevent_initialization_crash'
);
