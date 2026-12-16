-- Subjects seed data
INSERT INTO public.subjects (code, name, icon, color, order_index) VALUES
  ('polity', 'Indian Polity', '🏛️', 'from-blue-500 to-blue-600', 1),
  ('economy', 'Indian Economy', '📊', 'from-green-500 to-green-600', 2),
  ('environment', 'Environment & Ecology', '🌿', 'from-emerald-500 to-emerald-600', 3),
  ('scitech', 'Science & Technology', '🔬', 'from-purple-500 to-purple-600', 4),
  ('history', 'Modern Indian History', '📜', 'from-amber-500 to-amber-600', 5),
  ('geography', 'Geography', '🌍', 'from-orange-500 to-orange-600', 6),
  ('ca', 'Current Affairs', '📰', 'from-pink-500 to-pink-600', 7),
  ('csat', 'CSAT', '📐', 'from-slate-500 to-slate-600', 8)
ON CONFLICT (code) DO NOTHING;