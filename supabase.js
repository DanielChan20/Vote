import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://jdeunvlfxckhdrbyjkwh.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpkZXVudmxmeGNraGRyYnlqa3doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU0MzUyNjIsImV4cCI6MjA5MTAxMTI2Mn0.ZVRdcnNXf98WG7FUCjx0N1wK80seb5Iew1dWMf-aVAg";

export const supabase = createClient(supabaseUrl, supabaseKey);