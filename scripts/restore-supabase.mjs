// Écrit le SQL qui recrée, à partir d'un dump déchiffré, les tables et les lignes sauvegardées.
// Le dump ne contient ni contraintes ni policies : procédure complète dans supabase/README.md.
//
//   node scripts/restore-supabase.mjs <dossier du dump> <restore.sql>
//
// Le SQL contient les contacts des organisateurs : l'écrire hors du dépôt, le supprimer après.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [dossier, sortie] = process.argv.slice(2);
if (!dossier || !sortie) {
  console.error('Usage : node scripts/restore-supabase.mjs <dossier du dump> <restore.sql>');
  process.exit(1);
}

const lire = (fichier) => JSON.parse(readFileSync(join(dossier, fichier), 'utf8'));
const DELIMITEUR = '$restore$';

const colonne = (c) => {
  if (c.data_type === 'ARRAY' || c.data_type === 'USER-DEFINED') {
    throw new Error(`Type non géré : ${c.table_name}.${c.column_name} (${c.data_type})`);
  }
  const defaut = c.column_default ? ` default ${c.column_default}` : '';
  const requis = c.is_nullable === 'NO' ? ' not null' : '';
  return `  "${c.column_name}" ${c.data_type}${requis}${defaut}`;
};

const tables = Map.groupBy(lire('schema.json'), (c) => c.table_name);
const sql = ['begin;'];
for (const [table, colonnes] of tables) {
  sql.push(`create table public."${table}" (\n${colonnes.map(colonne).join(',\n')}\n);`);
  // Le manifeste liste les tables sauvegardées : les autres sont recréées vides.
  if (!existsSync(join(dossier, `${table}.json`))) continue;
  const lignes = JSON.stringify(lire(`${table}.json`));
  if (lignes.includes(DELIMITEUR)) throw new Error(`Délimiteur présent dans ${table}.json`);
  sql.push(
    `insert into public."${table}" select * from json_populate_recordset(null::public."${table}", ${DELIMITEUR}${lignes}${DELIMITEUR}::json);`
  );
}
sql.push('commit;', '');
writeFileSync(sortie, sql.join('\n'), { mode: 0o600 });
console.log(`${tables.size} tables écrites dans ${sortie}`);
