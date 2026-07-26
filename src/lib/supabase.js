import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://fjjmkvvaqkzctyrjsctj.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqam1rdnZhcWt6Y3R5cmpzY3RqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUwMDk3MjMsImV4cCI6MjEwMDU4NTcyM30.SVFBKyHRm8pOWo4or9ROCW-V9kBoHk0PKqhE6RIgWko";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
