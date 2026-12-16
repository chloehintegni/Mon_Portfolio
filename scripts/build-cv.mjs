// Génère le CV (FR et EN) en PDF à partir des mêmes données que le portfolio
// (src/data/content.js et content.en.js) : modifier le portfolio puis lancer
// `bun run cv` suffit à garder le CV à jour.
//
// Rendu : une page HTML imprimée en PDF par Chrome/Chromium en mode headless.
// Si Chrome n'est pas trouvé automatiquement : CHROME_PATH=/chemin/vers/chrome bun run cv

import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join, dirname } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { spawnSync } from "node:child_process"

import * as fr from "../src/data/content.js"
import * as en from "../src/data/content.en.js"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const OUT_DIR = join(ROOT, "public", "files")

const LABELS = {
  fr: {
    file: "CV_Chloe_Hintegni.pdf",
    htmlLang: "fr",
    profile: "Profil",
    experience: "Expérience",
    projects: "Projets",
    academic: "Projets académiques (Laravel)",
    education: "Formation",
    skills: "Compétences",
    contact: "Contact",
    languages: "Langues",
    qualities: "Qualités",
    interests: "Centres d'intérêt",
    demo: "démo",
  },
  en: {
    file: "CV_Chloe_Hintegni_EN.pdf",
    htmlLang: "en",
    profile: "Profile",
    experience: "Experience",
    projects: "Projects",
    academic: "Academic projects (Laravel)",
    education: "Education",
    skills: "Skills",
    contact: "Contact",
    languages: "Languages",
    qualities: "Strengths",
    interests: "Interests",
    demo: "demo",
  },
}

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

// "https://github.com/x" -> "github.com/x" : plus lisible sur papier
const shortUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

const photo = `data:image/jpeg;base64,${readFileSync(join(ROOT, "src/assets/Moi.jpeg")).toString("base64")}`

function render(data, L) {
  const { profile, skills, projects, experience, education, cv } = data
  const featured = projects.filter((p) => p.featured)
  const secondary = projects.filter((p) => !p.featured && !p.academic)
  const academic = projects.filter((p) => p.academic)

  // Deux stages consécutifs dans la même entreprise et au même poste
  // (RightCom) : une seule entrée, pour gagner de la place.
  const jobs = []
  for (const e of experience) {
    const prev = jobs[jobs.length - 1]
    if (prev && prev.company === e.company && prev.role === e.role) {
      prev.period += ` · ${e.period}`
      prev.details += ` ${e.details}`
      prev.stack = [...new Set([...prev.stack, ...e.stack])]
    } else {
      jobs.push({ ...e, stack: [...e.stack] })
    }
  }

  const linksOf = (p) =>
    [
      p.demo && `<a href="${esc(p.demo)}">${esc(shortUrl(p.demo))}</a>`,
      p.link && `<a href="${esc(p.link)}">${esc(shortUrl(p.link))}</a>`,
    ]
      .filter(Boolean)
      .join(" · ")

  const experienceHtml = jobs
    .map(
      (e) => `
      <div class="item">
        <div class="item__head">
          <h3>${esc(e.role)} <span class="at">· ${esc(e.company)}</span></h3>
          <span class="date">${esc(e.period)}</span>
        </div>
        <p>${esc(e.details)}</p>
        <p class="stack">${e.stack.map(esc).join(" · ")}</p>
      </div>`
    )
    .join("")

  const projectsHtml = featured
    .map((p) => {
      const links = linksOf(p)
      return `
      <div class="item item--project">
        <div class="item__head">
          <h3>${esc(p.name)} <span class="at">· ${esc(p.role)}</span></h3>
        </div>
        <p>${esc(p.summary || p.description)}</p>
        <p class="stack">${p.stack.map(esc).join(" · ")}${links ? ` — ${links}` : ""}</p>
      </div>`
    })
    .join("")

  // Projets secondaires : une ligne chacun
  const secondaryHtml = secondary
    .map((p) => {
      const links = linksOf(p)
      return `
      <p class="line"><strong>${esc(p.name)}</strong> <span class="at">· ${esc(p.role)}</span> — ${esc(
        p.summary || p.description
      )} <span class="stack-inline">(${p.stack.map(esc).join(", ")})</span>${links ? ` — ${links}` : ""}</p>`
    })
    .join("")

  const academicHtml = academic.length
    ? `<p class="academic"><strong>${esc(L.academic)} :</strong> ${academic
        .map((p) => esc(p.name))
        .join(", ")}.</p>`
    : ""

  const skillsHtml = Object.entries(skills)
    .map(
      ([cat, items]) => `
      <div class="skill-group">
        <h4>${esc(cat)}</h4>
        <p>${items.map(esc).join(", ")}</p>
      </div>`
    )
    .join("")

  const educationHtml = education
    .map(
      (e) => `
      <div class="edu">
        <strong>${esc(e.title)}</strong>
        <span>${e.school ? `${esc(e.school)} · ` : ""}${esc(e.year)}</span>
      </div>`
    )
    .join("")

  const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`

  return `<!DOCTYPE html>
<html lang="${L.htmlLang}">
<head>
<meta charset="UTF-8" />
<title>CV — ${esc(profile.name)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --ink: #0B1F3A; --dim: #4A5D7A; --accent: #2563EB; --accent-dark: #1E40AF;
    --side: #0B2545; --side-ink: #E7EFFC; --side-dim: #9FB6D8; --line: #DCE6F3;
  }
  html, body { width: 210mm; }
  body {
    font-family: "Inter", "Segoe UI", Arial, sans-serif; font-size: 8.3pt; line-height: 1.38;
    color: var(--ink); -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  .page { display: grid; grid-template-columns: 62mm 1fr; min-height: 297mm; }
  h1, h2, h3, h4 { font-family: "Space Grotesk", "Segoe UI", Arial, sans-serif; }
  a { color: inherit; text-decoration: none; }

  /* Colonne latérale */
  .side { background: var(--side); color: var(--side-ink); padding: 10mm 7mm 8mm; }
  .photo {
    width: 30mm; height: 30mm; border-radius: 50%; object-fit: cover; object-position: 50% 22%;
    display: block; margin: 0 auto 5mm; border: 2px solid #60A5FA;
  }
  .side h2 {
    font-size: 9pt; text-transform: uppercase; letter-spacing: 0.12em; color: #93C5FD;
    margin: 4.5mm 0 2mm; padding-bottom: 1mm; border-bottom: 1px solid rgba(147,197,253,0.3);
  }
  .side h2:first-of-type { margin-top: 0; }
  .contact p { margin-bottom: 1.3mm; }
  /* Liens longs (GitHub, LinkedIn) : plus petits plutôt que coupés en plein mot */
  .contact a { font-size: 7.2pt; }
  .contact .k { display: block; color: var(--side-dim); font-size: 7.2pt; }
  .skill-group { margin-bottom: 1.8mm; }
  .skill-group h4 { font-size: 7.8pt; font-weight: 600; color: #fff; margin-bottom: 0.4mm; }
  .skill-group p { color: var(--side-dim); }
  .side ul { list-style: none; }
  .side li { margin-bottom: 1mm; color: var(--side-dim); }
  .side li::before { content: "▸ "; color: #60A5FA; }
  .langs p { color: var(--side-dim); margin-bottom: 1mm; }
  .langs strong { color: #fff; font-weight: 500; }

  /* Colonne principale */
  .main { padding: 9mm 10mm 7mm 9mm; }
  .name { font-size: 24pt; font-weight: 700; letter-spacing: -0.02em; line-height: 1.05; }
  .title { font-size: 11pt; color: var(--accent); font-weight: 600; margin: 1.5mm 0 0.5mm; font-family: "Space Grotesk", sans-serif; }
  .loc { color: var(--dim); font-size: 8pt; }
  .main h2 {
    font-size: 10.5pt; color: var(--accent-dark); text-transform: uppercase; letter-spacing: 0.08em;
    margin: 3.4mm 0 1.8mm; padding-bottom: 1mm; border-bottom: 1.5px solid var(--line);
  }
  .bio { color: var(--dim); }
  .item { margin-bottom: 2.2mm; break-inside: avoid; }
  .item--project { margin-bottom: 2mm; }
  .line { color: var(--dim); margin-bottom: 1.4mm; }
  .line strong { color: var(--ink); font-weight: 600; font-family: "Space Grotesk", sans-serif; }
  .line .at { color: var(--accent); }
  .stack-inline { color: var(--accent-dark); font-size: 7.4pt; }
  .item__head { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; }
  .item h3 { font-size: 9.6pt; font-weight: 600; }
  .item .at { font-weight: 500; color: var(--accent); }
  .date { font-size: 7.6pt; color: var(--dim); white-space: nowrap; }
  .item p { color: var(--dim); margin-top: 0.6mm; }
  .item .stack { font-size: 7.4pt; color: var(--accent-dark); margin-top: 0.8mm; }
  .academic { color: var(--dim); }
  .academic strong { color: var(--ink); font-weight: 600; }
  .edu { margin-bottom: 1.6mm; }
  .edu strong { display: block; font-weight: 600; color: #fff; font-size: 7.8pt; }
  .edu span { color: var(--side-dim); }
</style>
</head>
<body>
<div class="page">
  <aside class="side">
    <img class="photo" src="${photo}" alt="" />

    <h2>${esc(L.contact)}</h2>
    <div class="contact">
      <p><span class="k">Email</span><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></p>
      <p><span class="k">Tél.</span>${esc(profile.phone)}</p>
      <p><span class="k">WhatsApp</span>${esc(profile.whatsapp)}</p>
      <p><span class="k">GitHub</span><a href="${esc(profile.github)}">${esc(shortUrl(profile.github))}</a></p>
      <p><span class="k">LinkedIn</span><a href="${esc(profile.linkedin)}">${esc(shortUrl(profile.linkedin))}</a></p>
    </div>

    <h2>${esc(L.skills)}</h2>
    ${skillsHtml}

    <h2>${esc(L.education)}</h2>
    ${educationHtml}

    <h2>${esc(L.languages)}</h2>
    <div class="langs">${cv.languages
      .map((l) => `<p><strong>${esc(l.name)}</strong> — ${esc(l.level)}</p>`)
      .join("")}</div>

    <h2>${esc(L.qualities)}</h2>
    ${list(cv.qualities)}

    <h2>${esc(L.interests)}</h2>
    ${list(cv.interests)}
  </aside>

  <main class="main">
    <h1 class="name">${esc(profile.name)}</h1>
    <p class="title">${esc(profile.title)}</p>
    <p class="loc">${esc(profile.location)}</p>

    <h2>${esc(L.profile)}</h2>
    <p class="bio">${esc(cv.summary || profile.bio)}</p>

    <h2>${esc(L.experience)}</h2>
    ${experienceHtml}

    <h2>${esc(L.projects)}</h2>
    ${projectsHtml}
    ${secondaryHtml}
    ${academicHtml}
  </main>
</div>
</body>
</html>`
}

function findChrome() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH
  const candidates = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser"]
  for (const bin of candidates) {
    const r = spawnSync("which", [bin], { encoding: "utf8" })
    if (r.status === 0) return r.stdout.trim()
  }
  throw new Error("Chrome/Chromium introuvable : définis CHROME_PATH=/chemin/vers/chrome")
}

function printPdf(chrome, htmlPath, pdfPath, profileDir) {
  const r = spawnSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      `--user-data-dir=${profileDir}`,
      // Laisse le temps aux polices Google de se charger avant l'impression
      "--virtual-time-budget=8000",
      `--print-to-pdf=${pdfPath}`,
      pathToFileURL(htmlPath).href,
    ],
    { encoding: "utf8" }
  )
  if (r.status !== 0) throw new Error(`Échec de Chrome :\n${r.stderr}`)
}

const chrome = findChrome()
const work = mkdtempSync(join(tmpdir(), "cv-"))
try {
  for (const [lang, data] of [["fr", fr], ["en", en]]) {
    const L = LABELS[lang]
    const htmlPath = join(work, `cv-${lang}.html`)
    writeFileSync(htmlPath, render(data, L))
    const pdfPath = join(OUT_DIR, L.file)
    printPdf(chrome, htmlPath, pdfPath, join(work, `profile-${lang}`))
    // Compte les pages (objets « /Type /Page ») pour prévenir si le CV déborde
    const pages = (readFileSync(pdfPath, "latin1").match(/\/Type\s*\/Page[^s]/g) || []).length
    console.log(`✓ ${pdfPath} (${pages} page${pages > 1 ? "s" : ""})`)
    if (pages > 1) console.warn("  ⚠ Le CV dépasse une page : raccourcis un texte (cv.summary, summary des projets…)")
  }
} finally {
  rmSync(work, { recursive: true, force: true })
}
