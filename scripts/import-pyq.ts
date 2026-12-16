import { createClient } from '@supabase/supabase-js'
import { readFileSync } from 'fs'
import { resolve } from 'path'
import { parse } from 'csv-parse/sync'

const supabaseUrl = process.env.SUPABASE_URL || ''
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

interface CSVQuestion {
  stem: string
  option_a: string
  option_b: string
  option_c: string
  option_d: string
  correct_option: string
  explanation: string
  elimination_tips: string
  subject_code: string
  topic_name: string
  difficulty: 'easy' | 'medium' | 'hard'
  year: number
  source: string
  tags: string
}

async function importPYQ(csvPath: string) {
  console.log(`Importing PYQ from ${csvPath}...`)

  const csvContent = readFileSync(csvPath, 'utf-8')
  const records = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as CSVQuestion[]

  console.log(`Found ${records.length} questions in CSV`)

  // Get subject and topic IDs
  const { data: subjects } = await supabase.from('subjects').select('id, code')
  const { data: topics } = await supabase.from('topics').select('id, name, subject_id')

  const subjectMap = new Map(subjects?.map(s => [s.code, s.id]) || [])
  const topicMap = new Map(topics?.map(t => [`${t.subject_id}:${t.name}`, t.id]) || [])

  let imported = 0
  let skipped = 0
  let errors = 0

  for (const record of records) {
    try {
      const subjectId = subjectMap.get(record.subject_code)
      if (!subjectId) {
        console.warn(`Subject not found: ${record.subject_code}`)
        skipped++
        continue
      }

      const topicKey = `${subjectId}:${record.topic_name}`
      const topicId = topicMap.get(topicKey)
      if (!topicId) {
        console.warn(`Topic not found: ${record.topic_name} for subject ${record.subject_code}`)
        skipped++
        continue
      }

      const options = [
        { id: 'A', text: record.option_a },
        { id: 'B', text: record.option_b },
        { id: 'C', text: record.option_c },
        { id: 'D', text: record.option_d },
      ]

      const eliminationTips = record.elimination_tips
        ? record.elimination_tips.split('|').map(t => t.trim()).filter(Boolean)
        : []

      const tags = record.tags
        ? record.tags.split(',').map(t => t.trim()).filter(Boolean)
        : []

      const { error } = await supabase.from('questions').upsert({
        stem: record.stem,
        options,
        correct_option: record.correct_option,
        explanation: record.explanation,
        elimination_tips: eliminationTips,
        subject_id: subjectId,
        topic_id: topicId,
        difficulty: record.difficulty,
        year: record.year,
        source: record.source || 'pyq',
        tags,
      }, { onConflict: 'stem,subject_id,year' })

      if (error) {
        console.error(`Error importing question: ${error.message}`)
        errors++
      } else {
        imported++
      }
    } catch (err) {
      console.error(`Error processing record:`, err)
      errors++
    }
  }

  console.log(`\nImport complete:`)
  console.log(`  Imported: ${imported}`)
  console.log(`  Skipped: ${skipped}`)
  console.log(`  Errors: ${errors}`)
}

// Run if called directly
const csvPath = process.argv[2]
if (csvPath) {
  importPYQ(resolve(csvPath)).catch(console.error)
} else {
  console.log('Usage: tsx scripts/import-pyq.ts <path-to-csv>')
  console.log('\nExpected CSV columns:')
  console.log('stem,option_a,option_b,option_c,option_d,correct_option,explanation,elimination_tips,subject_code,topic_name,difficulty,year,source,tags')
  console.log('\nelimination_tips: pipe-separated (e.g., "Tip 1|Tip 2|Tip 3")')
  console.log('tags: comma-separated (e.g., "fundamental-rights,article-19")')
}