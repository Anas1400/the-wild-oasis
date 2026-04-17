import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://vdhydmbxrgocgeyksmwg.supabase.co";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZkaHlkbWJ4cmdvY2dleWtzbXdnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc3MTcxNDEsImV4cCI6MjA4MzI5MzE0MX0.gTTqr5UBPPtmRoDfE02PnTIlRkmgGXm3QtKgSInG3vo";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
