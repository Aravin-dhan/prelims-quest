-- Badges seed data (reference table for badge definitions)
-- This is a reference table, actual user badges are in user_badges

CREATE TABLE IF NOT EXISTS public.badge_definitions (
  badge_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  icon TEXT NOT NULL,
  description TEXT NOT NULL,
  xp_reward INT NOT NULL,
  rarity TEXT NOT NULL CHECK (rarity IN ('common', 'uncommon', 'rare', 'epic', 'legendary', 'mythic')),
  category TEXT NOT NULL CHECK (category IN ('accuracy', 'streak', 'speed', 'subject', 'social', 'special'))
);

INSERT INTO public.badge_definitions (badge_id, name, icon, description, xp_reward, rarity, category) VALUES
  ('sharpshooter', 'Sharpshooter', '🎯', '90%+ accuracy in a single session', 200, 'rare', 'accuracy'),
  ('comeback', 'Comeback King', '🔄', 'Recover from <40% to >70% in one mock', 300, 'epic', 'accuracy'),
  ('streak_master', 'Streak Master', '🔥', 'Maintain a 30-day streak', 500, 'legendary', 'streak'),
  ('speed_demon', 'Speed Demon', '⚡', 'Complete full mock in <100 min with 70%+', 300, 'epic', 'speed'),
  ('elimination_expert', 'Elimination Expert', '🧠', 'Use elimination 50 times', 200, 'uncommon', 'special'),
  ('night_owl', 'Night Owl', '🦉', 'Solve 100 questions between 10PM-5AM', 150, 'uncommon', 'special'),
  ('early_bird', 'Early Bird', '🐦', 'Daily quiz before 8AM for 7 consecutive days', 150, 'uncommon', 'streak'),
  ('csat_crusher', 'CSAT Crusher', '📐', 'Score 120+ in CSAT mock', 300, 'rare', 'subject'),
  ('polity_pro', 'Polity Pro', '🏛️', '95%+ in Polity across 5 mocks', 250, 'rare', 'subject'),
  ('economy_expert', 'Economy Expert', '📊', '90%+ in Economy across 5 mocks', 250, 'rare', 'subject'),
  ('squad_leader', 'Squad Leader', '👑', 'Lead squad to #1 weekly rank', 300, 'epic', 'social'),
  ('perfectionist', 'Perfectionist', '💎', '100% accuracy in a full mock', 1000, 'mythic', 'accuracy')
ON CONFLICT (badge_id) DO UPDATE SET
  name = EXCLUDED.name,
  icon = EXCLUDED.icon,
  description = EXCLUDED.description,
  xp_reward = EXCLUDED.xp_reward,
  rarity = EXCLUDED.rarity,
  category = EXCLUDED.category;