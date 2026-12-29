import {resolve} from 'node:path';
import {packCard} from '../examples/moon-card/pack.mjs';
import {createRequire} from 'node:module';
import {readFile,mkdir,copyFile,cp,readdir,unlink,realpath,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const require=createRequire(new URL('../../Engine/package.json',import.meta.url));
const {rollup}=require('rollup'),{nodeResolve}=require('@rollup/plugin-node-resolve'),commonjs=require('@rollup/plugin-commonjs'),ts=require('typescript');
const root=fileURLToPath(new URL('../',import.meta.url));
export async function build(){
  await mkdir(new URL('../dist',import.meta.url),{recursive:true});
  const graph=await rollup({input:{gallery:root+'src/app.ts',consumer:root+'src/consumer.ts','moon-card':root+'examples/moon-card/main.ts'},plugins:[{
    name:'gallery-typescript',transform(code,id){if(!id.endsWith('.ts'))return null;return {code:ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2023,module:ts.ModuleKind.ESNext,verbatimModuleSyntax:true}}).outputText,map:null};},
  },nodeResolve({browser:true,extensions:['.mjs','.js','.json','.ts']}),commonjs()],onwarn(warning,defaultHandler){if(warning.code==='CIRCULAR_DEPENDENCY')return;defaultHandler(warning);}});
  const output=await graph.write({dir:root+'dist',format:'es',entryFileNames:'[name].js',chunkFileNames:'chunks/[name]-[hash].js'});await graph.close();
  // Prune only obsolete Rollup hash chunks after a successful write. Never remove source or arbitrary dist files.
  const workspaceReal=await realpath(root),chunkPath=resolve(workspaceReal,'dist','chunks');
  if(await realpath(chunkPath)!==chunkPath)throw Error('Refusing chunk cleanup through a redirected directory');
  const emitted=new Set(output.output.map(file=>file.fileName));let removed=0,removedBytes=0;
  for(const file of await readdir(chunkPath,{withFileTypes:true}))if(file.isFile()&&/^[A-Za-z0-9_-]+-[A-Za-z0-9_-]{8}\.js$/.test(file.name)&&!emitted.has('chunks/'+file.name)){
    const path=resolve(chunkPath,file.name);removedBytes+=(await stat(path)).size;await unlink(path);removed++;
  }
  if(removed)console.log('Removed '+removed+' obsolete generated chunks ('+removedBytes+' bytes)');
  for(const [from,to]of [['src/gallery.html','index.html'],['src/style.css','style.css'],['src/consumer.html','consumer.html']])await copyFile(root+from,root+'dist/'+to);
  const cardDir=root+'dist/examples/moon-card/';
  await mkdir(cardDir,{recursive:true});
  await packCard(cardDir+'moon-card.hya');
  await copyFile(root+'examples/moon-card/stage.html',cardDir+'index.html');
  await copyFile(root+'examples/moon-card/stage.css',cardDir+'stage.css');
  await cp(root+'assets',root+'dist/assets',{recursive:true});
  await copyFile(new URL('../../UI/themes/haiyue-dark.css',import.meta.url),root+'dist/ui-theme.css');
  console.log('Built Gallery and independent HYA consumer in dist/');
}
if(process.argv[1]===fileURLToPath(import.meta.url))await build();
