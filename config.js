// Kita Belajar — configuration de la synchronisation (voir SETUP.md).
// Même projet Supabase que ZCENE (table dédiée learn_state). Vide = mode sans compte.
// URL du projet Supabase et clé « anon public » : publiques par conception,
// la sécurité repose sur les règles d'accès (Row Level Security) de la table learn_state.
// Ne mets JAMAIS la clé « service_role » ici.
window.KB_CONFIG = {
  supabaseUrl: "https://fachhnqtigrmsdjoatpl.supabase.co",
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZhY2hobnF0aWdybXNkam9hdHBsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY0MDY3ODYsImV4cCI6MjExMTk4Mjc4Nn0.XlWzoThS7nvAW75Htx9iaXPuoColsO-MQVfjYjjp4rQ"
};
