import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[supabase] Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY in .env file. ' +
    'Auth features will not work. Please add your Supabase credentials to .env'
  );
}

const supabase = createClient(
  supabaseUrl || 'https://hhzrrrjhnurbnjltmslu.supabase.co',
  supabaseAnonKey || 'sb_publishable_G2fvHW9vJDwxMeh99ppc8A_rqdy2Yaa'
);

export default supabase;
