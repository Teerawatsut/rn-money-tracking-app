import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://bdastqdfkvyrgatbkwuk.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJkYXN0cWRma3Z5cmdhdGJrd3VrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzODU2MzEsImV4cCI6MjA5Mzk2MTYzMX0.p6DQKKHfa0CsLpvqXeJJq0-NNH7njqjPe1vkD7nTvho";

export const supabase = createClient(supabaseUrl, supabaseKey);
