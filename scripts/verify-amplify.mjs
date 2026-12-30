import {existsSync, readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join, resolve} from 'node:path';
import {execFileSync} from 'node:child_process';

const root = resolve(import.meta.dirname, '../..');
const guide = join(root, '.agents/skills/aws-amplify');
const source = join(root, 'work/aws-toolkit/skills/core-skills/aws-amplify');
const hash = path => createHash('sha256').update(readFileSync(path)).digest('hex');
const files = dir => readdirSync(dir, {recursive:true, withFileTypes:true}).filter(f => f.isFile());
console.log('Node', process.version);
if (hash(join(guide, 'SKILL.md')) !== '38837c007b7da897c8f87b6e5fddc9a0ae2149aeace2c375c3843be6e60ed1cd')
  throw Error('Revisar version de aws-amplify');
if (existsSync(source)) {
  const originals = files(source);
  if (originals.length !== 99 || files(guide).length !== 99) throw Error('Revisar inventario');
  for (const file of originals) {
    const path = join(file.parentPath, file.name);
    if (hash(path) !== hash(join(guide, path.slice(source.length + 1)))) throw Error(path);
  }
  console.log('aws-amplify OK (99 archivos)');
} else console.warn('Solo se verifico SKILL.md');
try {
  execFileSync('aws', ['--version'], {stdio:'inherit'});
  execFileSync('aws', ['amplifygen3','app','list','help'], {stdio:['ignore','ignore','inherit'], env:{...process.env, AWS_PAGER:''}});
  console.log('Comando disponible. Acceso a AWS pendiente de verificar.');
} catch (error) {
  console.error(error.code === 'ENOENT' ? 'AWS CLI pendiente en PATH' : 'Fallo al consultar la version o la ayuda local de AWS CLI');
  process.exitCode = 1;
}
