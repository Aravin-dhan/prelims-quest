-- Mock Test Templates
-- These define pre-configured mock tests that users can start

CREATE TABLE IF NOT EXISTS public.mock_templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('full', 'sectional', 'pyq', 'custom')),
  subject_id UUID REFERENCES public.subjects,
  question_count INT NOT NULL,
  time_limit_minutes INT NOT NULL,
  difficulty_distribution JSONB DEFAULT '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'::jsonb,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO public.mock_templates (name, description, type, subject_id, question_count, time_limit_minutes, difficulty_distribution) VALUES
  -- Full Length Mocks
  ('Full Length Mock Test #1', 'Complete GS Paper I simulation (100 questions, 2 hours)', 'full', NULL, 100, 120, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('Full Length Mock Test #2', 'Complete GS Paper I simulation (100 questions, 2 hours)', 'full', NULL, 100, 120, '{"easy": 0.25, "medium": 0.55, "hard": 0.2}'),
  ('Full Length Mock Test #3', 'Complete GS Paper I simulation (100 questions, 2 hours)', 'full', NULL, 100, 120, '{"easy": 0.2, "medium": 0.6, "hard": 0.2}'),
  
  -- CSAT Mocks
  ('CSAT Mock Test #1', 'CSAT Paper II simulation (80 questions, 2 hours)', 'full', (SELECT id FROM public.subjects WHERE code = 'csat'), 80, 120, '{"easy": 0.4, "medium": 0.4, "hard": 0.2}'),
  ('CSAT Mock Test #2', 'CSAT Paper II simulation (80 questions, 2 hours)', 'full', (SELECT id FROM public.subjects WHERE code = 'csat'), 80, 120, '{"easy": 0.35, "medium": 0.45, "hard": 0.2}'),
  
  -- Sectional Mocks (Polity)
  ('Polity Sectional Mock #1', 'Polity focused test (20 questions, 25 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'polity'), 20, 25, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('Polity Sectional Mock #2', 'Polity focused test (20 questions, 25 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'polity'), 20, 25, '{"easy": 0.25, "medium": 0.55, "hard": 0.2}'),
  
  -- Sectional Mocks (Economy)
  ('Economy Sectional Mock #1', 'Economy focused test (15 questions, 20 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'economy'), 15, 20, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('Economy Sectional Mock #2', 'Economy focused test (15 questions, 20 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'economy'), 15, 20, '{"easy": 0.25, "medium": 0.55, "hard": 0.2}'),
  
  -- Sectional Mocks (Environment)
  ('Environment Sectional Mock #1', 'Environment focused test (15 questions, 20 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'environment'), 15, 20, '{"easy": 0.35, "medium": 0.45, "hard": 0.2}'),
  
  -- Sectional Mocks (Science & Tech)
  ('SciTech Sectional Mock #1', 'Science & Tech focused test (15 questions, 20 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'scitech'), 15, 20, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  
  -- Sectional Mocks (History)
  ('History Sectional Mock #1', 'History focused test (20 questions, 25 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'history'), 20, 25, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  
  -- Sectional Mocks (Geography)
  ('Geography Sectional Mock #1', 'Geography focused test (15 questions, 20 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'geography'), 15, 20, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  
  -- Sectional Mocks (Current Affairs)
  ('Current Affairs Sectional Mock #1', 'CA focused test (20 questions, 25 minutes)', 'sectional', (SELECT id FROM public.subjects WHERE code = 'ca'), 20, 25, '{"easy": 0.4, "medium": 0.4, "hard": 0.2}'),
  
  -- PYQ Year-wise Mocks
  ('UPSC Prelims 2023 Paper I', 'Actual 2023 GS Paper I (100 questions, 2 hours)', 'pyq', NULL, 100, 120, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('UPSC Prelims 2022 Paper I', 'Actual 2022 GS Paper I (100 questions, 2 hours)', 'pyq', NULL, 100, 120, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('UPSC Prelims 2021 Paper I', 'Actual 2021 GS Paper I (100 questions, 2 hours)', 'pyq', NULL, 100, 120, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('UPSC Prelims 2020 Paper I', 'Actual 2020 GS Paper I (100 questions, 2 hours)', 'pyq', NULL, 100, 120, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('UPSC Prelims 2019 Paper I', 'Actual 2019 GS Paper I (100 questions, 2 hours)', 'pyq', NULL, 100, 120, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  
  -- PYQ CSAT
  ('UPSC Prelims 2023 CSAT', 'Actual 2023 CSAT Paper II (80 questions, 2 hours)', 'pyq', (SELECT id FROM public.subjects WHERE code = 'csat'), 80, 120, '{"easy": 0.4, "medium": 0.4, "hard": 0.2}'),
  ('UPSC Prelims 2022 CSAT', 'Actual 2022 CSAT Paper II (80 questions, 2 hours)', 'pyq', (SELECT id FROM public.subjects WHERE code = 'csat'), 80, 120, '{"easy": 0.4, "medium": 0.4, "hard": 0.2}'),
  
  -- Topic-wise Practice Sets
  ('Fundamental Rights Drill', 'Article 12-35 focused practice (15 questions)', 'custom', (SELECT id FROM public.subjects WHERE code = 'polity'), 15, 18, '{"easy": 0.4, "medium": 0.4, "hard": 0.2}'),
  ('Budget & Economic Survey Drill', 'Annual budget and economic survey concepts (15 questions)', 'custom', (SELECT id FROM public.subjects WHERE code = 'economy'), 15, 18, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('Climate Change & Conventions Drill', 'UNFCCC, Paris Agreement, IPCC reports (15 questions)', 'custom', (SELECT id FROM public.subjects WHERE code = 'environment'), 15, 18, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('Space Missions Drill', 'ISRO missions, launch vehicles, satellites (15 questions)', 'custom', (SELECT id FROM public.subjects WHERE code = 'scitech'), 15, 18, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('Modern History Timeline Drill', '1857-1947 key events and personalities (20 questions)', 'custom', (SELECT id FROM public.subjects WHERE code = 'history'), 20, 25, '{"easy": 0.3, "medium": 0.5, "hard": 0.2}'),
  ('Indian Rivers & Tributaries Drill', 'Major river systems and tributaries (15 questions)', 'custom', (SELECT id FROM public.subjects WHERE code = 'geography'), 15, 18, '{"easy": 0.4, "medium": 0.4, "hard": 0.2}'),
  ('Last 6 Months CA Drill', 'Recent current affairs (20 questions)', 'custom', (SELECT id FROM public.subjects WHERE code = 'ca'), 20, 25, '{"easy": 0.4, "medium": 0.4, "hard": 0.2}');

-- Index for active templates
CREATE INDEX IF NOT EXISTS idx_mock_templates_active ON public.mock_templates(is_active, type);