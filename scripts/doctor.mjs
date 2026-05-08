import fs from 'node:fs';
import path from 'node:path';

const cwd = process.cwd();
const packagePath = path.join(cwd, 'package.json');

if (!fs.existsSync(packagePath)) {
  console.error('❌ package.json introuvable.');
  console.error(`Dossier courant: ${cwd}`);
  console.error('Placez-vous à la racine du projet Sportlify puis relancez npm install.');
  process.exit(1);
}

const required = ['app/page.tsx', 'app/layout.tsx', 'components/dashboard.tsx'];
const missing = required.filter((file) => !fs.existsSync(path.join(cwd, file)));

if (missing.length > 0) {
  console.error('❌ Le projet semble incomplet. Fichiers manquants:');
  missing.forEach((file) => console.error(`- ${file}`));
  process.exit(1);
}

console.log('✅ Structure projet valide. Vous pouvez lancer: npm install puis npm run dev');
