# Sportlify v1

Version 1 d'une application moderne de gestion d'équipes sportives (inspirée de SportEasy, mais orientée UX/UI premium), construite avec Next.js.

## Fonctionnalités v1
- Dashboard d'équipe moderne avec KPI en direct.
- Planning d'événements (entraînement, match, réunion).
- RSVP interactif (Présent / Peut-être / Absent).
- Fil de communication d'équipe.
- Thème clair/sombre persistant.

## Stack
- Next.js + React + TypeScript
- Tailwind CSS v4
- Supabase
- Axios
- Lucide React
- Framer Motion
- GSAP

## Installation (Windows / Mac / Linux)
1. Ouvrir un terminal à la racine du projet (là où se trouve `package.json`).
2. Vérifier la structure:
   ```bash
   npm run doctor
   ```
3. Installer les dépendances:
   ```bash
   npm install
   ```
4. Lancer le serveur local:
   ```bash
   npm run dev
   ```

## Erreur `ENOENT package.json` (ton cas)
Si tu vois:
`Could not read package.json ... ENOENT`
ça veut dire que ton terminal **n'est pas dans le bon dossier** ou que le projet a été récupéré partiellement.

Checklist rapide:
- Vérifie que `C:\Users\djeba\desktop\sportlify\package.json` existe.
- Si absent: re-clone/télécharge correctement le repo.
- Si présent: fais `cd C:\Users\djeba\desktop\sportlify` puis relance `npm run doctor`.

## Environnement
Copier `.env.example` vers `.env.local` puis renseigner les variables.
