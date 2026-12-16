-- PrelimsQuest Database Schema (Simplified - No Auth)
-- Run this in Supabase SQL Editor

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- SUBJECTS & TOPICS
-- ============================================
CREATE TABLE public.subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  color TEXT NOT NULL,
  order_index INT NOT NULL DEFAULT 0
);

CREATE TABLE public.topics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID NOT NULL REFERENCES public.subjects ON DELETE CASCADE,
  name TEXT NOT NULL,
  parent_id UUID REFERENCES public.topics ON DELETE CASCADE,
  order_index INT NOT NULL DEFAULT 0
);

-- ============================================
-- QUESTIONS (PYQ + Generated)
-- ============================================
CREATE TABLE public.questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  stem TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_option TEXT NOT NULL CHECK (correct_option IN ('A', 'B', 'C', 'D')),
  explanation TEXT NOT NULL,
  elimination_tips TEXT[] DEFAULT '{}',
  subject_id UUID NOT NULL REFERENCES public.subjects,
  topic_id UUID REFERENCES public.topics,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  year INT,
  source TEXT DEFAULT 'pyq',
  tags TEXT[] DEFAULT '{}',
  times_attempted INT DEFAULT 0,
  times_correct INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- MOCK TESTS (Anonymous sessions)
-- ============================================
CREATE TABLE public.mock_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type TEXT NOT NULL CHECK (type IN ('full', 'sectional', 'pyq', 'custom', 'daily')),
  name TEXT NOT NULL,
  total_questions INT NOT NULL,
  time_limit_minutes INT NOT NULL,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  started_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  score INT,
  negative_marks NUMERIC(5,2),
  subject_breakdown JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE public.mock_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL REFERENCES public.mock_sessions ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions,
  question_order INT NOT NULL,
  user_answer TEXT,
  is_correct BOOLEAN,
  time_taken_ms INT,
  eliminated_options TEXT[] DEFAULT '{}',
  flagged BOOLEAN DEFAULT FALSE
);

-- ============================================
-- LOCAL STORAGE KEYS (for anonymous persistence)
-- These are handled client-side via localStorage
-- No server tables needed for:
-- - streaks
-- - XP/levels
-- - badges
-- - spaced repetition
-- - squad (not in MVP)

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX idx_questions_subject_topic ON public.questions(subject_id, topic_id);
CREATE INDEX idx_questions_difficulty ON public.questions(difficulty);
CREATE INDEX idx_questions_year ON public.questions(year);
CREATE INDEX idx_mock_questions_session ON public.mock_questions(session_id);
CREATE INDEX idx_mock_sessions_status ON public.mock_sessions(status);

-- ============================================
-- RLS POLICIES (Public read, no write for anonymous)
-- ============================================
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mock_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mock_questions ENABLE ROW LEVEL SECURITY;

-- Public read access for all
CREATE POLICY "public_read_subjects" ON public.subjects FOR SELECT USING (true);
CREATE POLICY "public_read_topics" ON public.topics FOR SELECT USING (true);
CREATE POLICY "public_read_questions" ON public.questions FOR SELECT USING (true);
CREATE POLICY "public_read_mock_sessions" ON public.mock_sessions FOR SELECT USING (true);
CREATE POLICY "public_read_mock_questions" ON public.mock_questions FOR SELECT USING (true);

-- Anonymous insert for mock sessions (using anon key)
CREATE POLICY "anon_insert_mock_sessions" ON public.mock_sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "anon_insert_mock_questions" ON public.mock_questions FOR INSERT WITH CHECK (true);
CREATE POLICY "anon_update_mock_sessions" ON public.mock_sessions FOR UPDATE USING (true);
CREATE POLICY "anon_update_mock_questions" ON public.mock_questions FOR UPDATE USING (true);