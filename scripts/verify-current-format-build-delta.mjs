// Bound the inherited browser evidence to the one final dependency rebuild difference.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
const ts=createRequire(new URL('../../Engine/package.json',import.meta.url))('typescript');
const root='.artifacts/hya-current-format';
const before=JSON.parse(readFileSync(root+'/native-browser/report.json')).bundleHashes;
const sha=s=>createHash('sha256').update(s).digest('hex');
const logical=p=>p.replace(/-[A-Za-z0-9_-]{8}\.js$/,'-HASH.js');
const current=[];
function walk(dir){for(const e of readdirSync(dir,{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())walk(p);else if(/\.(js|css|html)$/.test(p))current.push(p.slice(5));}}
walk('dist');
function canonical(path,source){
  if(!path.endsWith('.js'))return source;
  const file=ts.createSourceFile(path,source,ts.ScriptTarget.ESNext,true,ts.ScriptKind.JS);
  const result=ts.transform(file,[context=>{
    const visit=node=>{
      if(ts.isNewExpression(node)&&node.expression.getText(file)==='Error'&&node.arguments?.length===1&&ts.isStringLiteral(node.arguments[0])&&node.arguments[0].text==='Buffered audio requires a shared resource owner')return ts.factory.createCallExpression(node.expression,undefined,node.arguments);
      if(ts.isStringLiteral(node)&&/chunks\/.*-[A-Za-z0-9_-]{8}\.js$/.test(node.text))return ts.factory.createStringLiteral(logical(node.text));
      return ts.visitEachChild(node,visit,context);
    };
    return node=>ts.visitNode(node,visit);
  }]);
  const output=ts.createPrinter({removeComments:true,newLine:ts.NewLineKind.LineFeed}).printFile(result.transformed[0]);
  result.dispose();return output;
}
const entries=[];
if(current.length!==Object.keys(before).length)throw Error('Unexpected final build entry count');
for(const path of Object.keys(before)){
  const target=current.find(x=>logical(x)===logical(path));if(!target)throw Error('Missing final entry '+path);
  const old=readFileSync(root+'/before/gallery-build/'+path,'utf8'),now=readFileSync('dist/'+target,'utf8');
  if(sha(old)!==before[path])throw Error('Initial build snapshot changed: '+path);
  const equal=canonical(path,old)===canonical(target,now);
  entries.push({before:path,after:target,beforeSha256:sha(old),afterSha256:sha(now),equalAfterNarrowNormalization:equal});
  if(!equal)throw Error('Unexpected final build change: '+path);
}
writeFileSync(root+'/build-delta.json',JSON.stringify({status:'passed',scope:'AST comparison normalizes whitespace/comments, generated chunk hashes, and only Error()/new Error() for the missing shared-audio-owner guard. Every other code node must match.',entries},null,2)+'\n');
console.log('Verified the bounded final build difference across '+entries.length+' files');
