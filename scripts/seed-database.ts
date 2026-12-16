import { createClient } from '@supabase/supabase-js'
import { readFileSync, readdirSync } from 'fs'
import { resolve } from 'path'

const supabaseUrl = process.env.SUPABASE_URL || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function seedDatabase() {
  console.log('Seeding database...')

  const seedDir = resolve(__dirname, '../supabase/seed')
  const files = readdirSync(seedDir).filter(f => f.endsWith('.sql')).sort()

  for (const file of files) {
    console.log(`Running ${file}...`)
    const sql = readFileSync(resolve(seedDir, file), 'utf-8')
    
    // Split by semicolon and execute each statement
    const statements = sql.split(';').map(s => s.trim()).filter(s => s && !s.startsWith('--'))
    
    for (const statement of statements) {
      if (statement) {
        const { error } = await supabase.rpc('exec_sql', { sql: statement })
        if (error && !error.message.includes('already exists') && !error.message.includes('duplicate')) {
          console.warn(`Warning in ${file}: ${error.message}`)
        }
      }
    }
  }

  console.log('Seeding complete!')
}

seedDatabase().catch(console.error)