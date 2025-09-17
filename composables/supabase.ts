import { createClient } from '@supabase/supabase-js'


let _client: ReturnType<typeof createClient> | null = null


export const useSupabase = () => {
if (_client) return _client
const config = useRuntimeConfig()
_client = createClient(
config.public.SUPABASE_URL,
config.public.SUPABASE_ANON_KEY,
{ auth: { persistSession: true } }
)
return _client
}


export const useSupabaseServer = () => {
const config = useRuntimeConfig()
return createClient(
config.SUPABASE_URL,
config.SUPABASE_SERVICE_ROLE_KEY,
{ auth: { persistSession: false } }
)
}