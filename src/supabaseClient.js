import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qcaozdhkxknjcuyvhlay.supabase.co";
const supabaseAnonKey = "sb_publishable_vvqFMIYi47igOeW9s2uxvg_1ZJLclzA";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);