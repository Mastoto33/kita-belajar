// Kita Belajar — configuration de la synchronisation (voir SETUP.md).
// Vide = mode sans compte : la progression reste dans le navigateur de l'appareil.
// URL du projet Supabase et clé « anon public » : publiques par conception,
// la sécurité repose sur les règles d'accès (Row Level Security) de la table learn_state.
// Ne mets JAMAIS la clé « service_role » ici.
window.KB_CONFIG = {
  supabaseUrl: "",
  supabaseKey: ""
};
