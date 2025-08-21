import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://nugcskmubwbijmegvjho.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im51Z2Nza211YndiaWptZWd2amhvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mzk2MzYzNDMsImV4cCI6MjA1NTIxMjM0M30.raT6PScjLROSo-yngVy-tTKzdG6AT0Mque_vpabOKB0";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
