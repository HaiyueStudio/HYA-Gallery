// Share a self-contained, double-clickable demo without starting a local server.
import {createRequire} from 'node:module';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {packCard} from './pack.mjs';
const require=createRequire(new URL('../../../Engine/package.json',import.meta.url));
const {rollup}=require('rollup'),{nodeResolve}=require('@rollup/plugin-node-resolve');
const ts=require('typescript');
const directory=new URL('./',import.meta.url);
await packCard();
const bundle=await rollup({
  input:fileURLToPath(new URL('main.ts',directory)),
  plugins:[{
    name:'card-ts',
    transform(source,id){
      if(!id.endsWith('.ts'))return;
      return ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2023}}).outputText;
    }
  },nodeResolve({browser:true}),require('@rollup/plugin-commonjs')()],
  onwarn(w,report){if(w.code!=='CIRCULAR_DEPENDENCY')report(w);}
});
try{
  const {output:[{code}]}=await bundle.generate({format:'iife',inlineDynamicImports:true});
  const read=(name,encoding='utf8')=>readFile(new URL(name,directory),encoding);
  const [css,template,hya]=await Promise.all([read('stage.css'),read('stage.html'),read('moon-card.hya','base64')]);
  const result=template.replace('<link rel="stylesheet" href="./stage.css">',()=>'<style>'+css+'</style>')
    .replace(/<a class="back".*?<\/a>/,'')
    .replace('./moon-card.hya','data:application/vnd.haiyue.animation;base64,'+hya)
    .replace('<script type="module" src="../../moon-card.js"></script>',()=>'<script>'+code.replace(/<\/script/gi,'<\\/script')+'</script>');
  const out=new URL('../../dist/',directory);
  await mkdir(out,{recursive:true});
  await writeFile(new URL('moon-card.html',out),result);
} finally {await bundle.close();}
