// Associe chaque nom de compétence (tel qu'écrit dans data/content.js)
// à sa vraie icône de marque. Basé sur react-icons/si (Simple Icons).
//
// ⚠️ REST API n'est PAS une marque (c'est un style d'architecture d'API,
// pas un produit) → icône générique lucide-react plutôt qu'un logo.
// Axios EST une bibliothèque avec un vrai logo → SiAxios.
// Idem pour SQL Server / Parse-Server : pas de logo de marque fiable
// dans ce set → icônes génériques lucide-react.

import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiBootstrap,
  SiAxios,
  SiMysql,
  SiGithub,
  SiBun,
  SiNodedotjs,
  SiClaude,
  SiOpencode,
  SiNextdotjs,
  SiTailwindcss,
  SiExpo,
  SiExpress,
  SiFastapi,
  SiLaravel,
  SiPostgresql,
  SiSupabase,
  SiDocker,
} from "react-icons/si"
// Pas de logo OpenAI dans Simple Icons → icône générique pour Codex
import { Database, Server, Palette, Webhook, CloudCog, SquareTerminal } from "lucide-react"

export const SKILL_ICONS = {
  React: SiReact,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "React-Bootstrap": SiBootstrap,
  "REST API": Webhook,
  "REST API / Axios": Webhook,
  Axios: SiAxios,
  "Parse-Server": Server,
  "Parse Cloud Code": CloudCog,
  "SQL Server": Database,
  MySQL: SiMysql,
  "Git & GitHub": SiGithub,
  Canva: Palette,
  Bun: SiBun,
  "Node.js": SiNodedotjs,
  "Claude Code": SiClaude,
  Codex: SquareTerminal,
  OpenCode: SiOpencode,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "React Native (Expo)": SiExpo,
  Express: SiExpress,
  "Python / FastAPI": SiFastapi,
  Laravel: SiLaravel,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  Docker: SiDocker,
}

export const SKILL_ICON_COLORS = {
  React: "#61DAFB",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  HTML5: "#E34F26",
  CSS3: "#1572B6",
  "React-Bootstrap": "#7952B3",
  Axios: "#5A29E4",
  MySQL: "#4479A1",
  // Logos noir et beige clair : on suit la couleur du texte pour rester
  // visibles en mode clair comme en mode sombre.
  "Git & GitHub": "var(--ink)",
  Canva: "#00C4CC",
  Bun: "var(--ink)",
  "Node.js": "#5FA04E",
  "Claude Code": "#D97757",
  OpenCode: "var(--ink)",
  // Logos noirs (Next.js, Expo, Express) : couleur du texte pour les deux thèmes
  "Next.js": "var(--ink)",
  "React Native (Expo)": "var(--ink)",
  Express: "var(--ink)",
  "Tailwind CSS": "#06B6D4",
  "Python / FastAPI": "#009688",
  Laravel: "#FF2D20",
  PostgreSQL: "#4169E1",
  Supabase: "#3ECF8E",
  Docker: "#2496ED",
}