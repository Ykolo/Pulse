# 📡 Pulse - Technical Manifest (Zero-Cost Version)

## 1. Vision & Nom
- **Nom :** Pulse
- **Concept :** Dashboard minimaliste de veille open-source.
- **Vibe :** Ultra-minimaliste, fluide (style Vercel/Linear).

## 2. Stack Technique
- **Framework :** Next.js 15 (App Router)
- **API :** tRPC + TanStack Query
- **Auth :** Better Auth (Google/GitHub OAuth)
- **Database :** Neon (PostgreSQL) + Prisma ORM
- **State :** Zustand (Language FR/EN + UI State)
- **Animations :** Framer Motion
- **Notifications :** Resend (Tier gratuit : 3000 emails/mois)

## 3. Système de Scoring (Zero-Cost)
- **Primary :** Scoring algorithmique en TypeScript (Stars velocity, Repo structure, Recency).
- **Secondary :** Analyse de texte via Google Gemini API (Free Tier) uniquement pour les projets dépassant un certain seuil de hype.
- **Cron :** Vercel Cron Jobs pour automatiser le fetch GitHub quotidien.

## 4. UI & UX
- **Design :** Dark Mode (#000), bordures fines (#333), typo Inter.
- **Mobile :** Navigation par onglets (Tab bar) en bas.
- **Interactions :** Micro-animations fluides avec Framer Motion.

## 5. Schéma de Données (Prisma)
- `User` : Profil, OAuth.
- `Project` : GitHub data, stats_score, ai_summary, category, language.
- `Bookmark` : Relation User-Project.
