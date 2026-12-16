import { createClient } from '@supabase/supabase-js'

// This module is reserved for server-side use and is not included in the Vite client build.
// Keep environment access runtime-safe when TypeScript checks all source files.
const runtimeEnv = (globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> }
}).process?.env

const supabaseUrl = runtimeEnv?.SUPABASE_URL || ''
const supabaseServiceKey = runtimeEnv?.SUPABASE_SERVICE_ROLE_KEY || ''

export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})
