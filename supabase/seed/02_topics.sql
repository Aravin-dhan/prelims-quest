-- Topics seed data
-- Polity topics
INSERT INTO public.topics (subject_id, name, order_index) 
SELECT id, name, order_index FROM (VALUES
  ('polity', 'Constitutional Framework', 1),
  ('polity', 'Fundamental Rights', 2),
  ('polity', 'Directive Principles', 3),
  ('polity', 'Union Executive', 4),
  ('polity', 'State Executive', 5),
  ('polity', 'Parliament', 6),
  ('polity', 'State Legislature', 7),
  ('polity', 'Judiciary', 8),
  ('polity', 'Centre-State Relations', 9),
  ('polity', 'Local Government', 10),
  ('polity', 'Elections', 11),
  ('polity', 'Constitutional Bodies', 12),
  ('polity', 'Non-Constitutional Bodies', 13),
  ('polity', 'Amendments', 14),
  ('polity', 'Emergency Provisions', 15)
) AS v(code, name, order_index)
JOIN public.subjects s ON s.code = v.code
ON CONFLICT DO NOTHING;

-- Economy topics
INSERT INTO public.topics (subject_id, name, order_index) 
SELECT id, name, order_index FROM (VALUES
  ('economy', 'National Income', 1),
  ('economy', 'Money & Banking', 2),
  ('economy', 'Inflation', 3),
  ('economy', 'Fiscal Policy', 4),
  ('economy', 'Monetary Policy', 5),
  ('economy', 'Budget & Taxation', 6),
  ('economy', 'External Sector', 7),
  ('economy', 'Planning & NITI Aayog', 8),
  ('economy', 'Agriculture', 9),
  ('economy', 'Industry & Services', 10),
  ('economy', 'Infrastructure', 11),
  ('economy', 'Social Sector', 12),
  ('economy', 'Financial Markets', 13),
  ('economy', 'International Organizations', 14)
) AS v(code, name, order_index)
JOIN public.subjects s ON s.code = v.code
ON CONFLICT DO NOTHING;

-- Environment topics
INSERT INTO public.topics (subject_id, name, order_index) 
SELECT id, name, order_index FROM (VALUES
  ('environment', 'Ecology Basics', 1),
  ('environment', 'Biodiversity', 2),
  ('environment', 'Conservation', 3),
  ('environment', 'Climate Change', 4),
  ('environment', 'Pollution', 5),
  ('environment', 'Environmental Laws', 6),
  ('environment', 'International Conventions', 7),
  ('environment', 'Sustainable Development', 8)
) AS v(code, name, order_index)
JOIN public.subjects s ON s.code = v.code
ON CONFLICT DO NOTHING;

-- Science & Technology topics
INSERT INTO public.topics (subject_id, name, order_index) 
SELECT id, name, order_index FROM (VALUES
  ('scitech', 'Space Technology', 1),
  ('scitech', 'Defence Technology', 2),
  ('scitech', 'Biotechnology', 3),
  ('scitech', 'Nuclear Technology', 4),
  ('scitech', 'Information Technology', 5),
  ('scitech', 'Robotics & AI', 6),
  ('scitech', 'Nanotechnology', 7),
  ('scitech', 'Health & Diseases', 8),
  ('scitech', 'Physics & Chemistry Basics', 9)
) AS v(code, name, order_index)
JOIN public.subjects s ON s.code = v.code
ON CONFLICT DO NOTHING;

-- History topics
INSERT INTO public.topics (subject_id, name, order_index) 
SELECT id, name, order_index FROM (VALUES
  ('history', 'Decline of Mughals', 1),
  ('history', 'European Penetration', 2),
  ('history', 'British Expansion', 3),
  ('history', 'Administrative Changes', 4),
  ('history', 'Socio-Religious Reforms', 5),
  ('history', 'Revolt of 1857', 6),
  ('history', 'National Movement Phase 1', 7),
  ('history', 'National Movement Phase 2', 8),
  ('history', 'National Movement Phase 3', 9),
  ('history', 'Partition & Independence', 10),
  ('history', 'Post-Independence Consolidation', 11)
) AS v(code, name, order_index)
JOIN public.subjects s ON s.code = v.code
ON CONFLICT DO NOTHING;

-- Geography topics
INSERT INTO public.topics (subject_id, name, order_index) 
SELECT id, name, order_index FROM (VALUES
  ('geography', 'Physical Geography', 1),
  ('geography', 'Indian Geography', 2),
  ('geography', 'Climate', 3),
  ('geography', 'Soil & Vegetation', 4),
  ('geography', 'Agriculture Geography', 5),
  ('geography', 'Mineral Resources', 6),
  ('geography', 'Industries', 7),
  ('geography', 'Transport & Communication', 8),
  ('geography', 'Population', 9),
  ('geography', 'Settlements', 10),
  ('geography', 'World Geography', 11)
) AS v(code, name, order_index)
JOIN public.subjects s ON s.code = v.code
ON CONFLICT DO NOTHING;

-- Current Affairs topics
INSERT INTO public.topics (subject_id, name, order_index) 
SELECT id, name, order_index FROM (VALUES
  ('ca', 'Government Schemes', 1),
  ('ca', 'International Relations', 2),
  ('ca', 'Economy Updates', 3),
  ('ca', 'Science & Tech Updates', 4),
  ('ca', 'Environment Updates', 5),
  ('ca', 'Awards & Honours', 6),
  ('ca', 'Sports', 7),
  ('ca', 'Reports & Indices', 8),
  ('ca', 'Books & Authors', 9),
  ('ca', 'Persons in News', 10)
) AS v(code, name, order_index)
JOIN public.subjects s ON s.code = v.code
ON CONFLICT DO NOTHING;

-- CSAT topics
INSERT INTO public.topics (subject_id, name, order_index) 
SELECT id, name, order_index FROM (VALUES
  ('csat', 'Reading Comprehension', 1),
  ('csat', 'Logical Reasoning', 2),
  ('csat', 'Data Interpretation', 3),
  ('csat', 'Basic Numeracy', 4),
  ('csat', 'Decision Making', 5)
) AS v(code, name, order_index)
JOIN public.subjects s ON s.code = v.code
ON CONFLICT DO NOTHING;