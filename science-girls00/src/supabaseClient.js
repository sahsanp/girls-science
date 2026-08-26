import { createClient } from '@supabase/supabase-js';

// URL limpa e chave pública integradas perfeitamente para o Science Girls
const SUPABASE_URL = 'https://rrlrljdtrefnvpvbzznc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ekeVtT6TuYXNk3uYmf5JGg_Eq8n8Qgr';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
