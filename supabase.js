const SUPABASE_URL = "MASUKKAN_SUPABASE_PROJECT_URL";
const SUPABASE_ANON_KEY = "MASUKKAN_SUPABASE_ANON_KEY";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

window.db = db;
