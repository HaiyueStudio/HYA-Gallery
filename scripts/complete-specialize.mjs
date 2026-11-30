// Development-only monomorphization of the source's numeric/function painter arguments.
import ts from '../../Engine/node_modules/typescript/lib/typescript.js';
const unwrap=n=>ts.isParenthesizedExpression(n)?unwrap(n.expression):n;
export function specializeComplete(effect,library){
 const parse=(s,name)=>ts.createSourceFile(name,s,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),inputs=[parse(effect,'effect.js'),parse(library,'library.js')],specs=new Map(),known=new Set();
 for(const file of inputs){const scan=n=>{if((ts.isFunctionDeclaration(n)||ts.isMethodDeclaration(n))&&n.name){known.add(n.name.text);const params=new Set(n.parameters.filter(p=>ts.isIdentifier(p.name)).map(p=>p.name.text)),poly=new Set();const find=x=>{if(ts.isTypeOfExpression(x)&&ts.isIdentifier(x.expression)&&params.has(x.expression.text))poly.add(x.expression.text);ts.forEachChild(x,find);};find(n.body);if(poly.size)specs.set(n.name.text,{node:n,params:[...poly]});}if(ts.isVariableDeclaration(n)&&ts.isIdentifier(n.name)&&n.initializer&&(ts.isArrowFunction(unwrap(n.initializer))||ts.isFunctionExpression(unwrap(n.initializer))))known.add(n.name.text);ts.forEachChild(n,scan);};scan(file);}
 function callable(expr,env,seen=new Set()){
  expr=unwrap(expr);if(ts.isArrowFunction(expr)||ts.isFunctionExpression(expr))return true;if(ts.isConditionalExpression(expr))return callable(expr.whenTrue,env,seen)||callable(expr.whenFalse,env,seen);
  if(!ts.isIdentifier(expr))return false;const name=expr.text;if(env.has(name))return env.get(name);if(seen.has(name))return false;seen.add(name);
  for(let p=expr.parent;p;p=p.parent){if(ts.isFunctionLike(p)){const param=p.parameters.find(x=>x.name.getText()===name);if(param){let called=false;const scan=x=>{if(ts.isCallExpression(x)&&ts.isIdentifier(x.expression)&&x.expression.text===name)called=true;ts.forEachChild(x,scan);};if(p.body)scan(p.body);return called||!!param.initializer&&callable(param.initializer,env,seen);}}
   if(ts.isBlock(p)||ts.isSourceFile(p)){let found;const scan=x=>{if(ts.isVariableDeclaration(x)&&x.name.getText()===name)found=x;if(x!==p&&ts.isFunctionLike(x))return;ts.forEachChild(x,scan);};scan(p);if(found?.initializer)return callable(found.initializer,env,seen);}}
  return known.has(name);
 }
 const printer=ts.createPrinter({newLine:ts.NewLineKind.LineFeed});
 function transform(file){const result=ts.transform(file,[context=>{
  function rewrite(node,env=new Map(),constants=new Map()){
   if((ts.isFunctionDeclaration(node)||ts.isMethodDeclaration(node))&&specs.has(node.name.text)){
    const spec=specs.get(node.name.text),variants=[];
    for(let mask=0;mask<1<<spec.params.length;mask++){
     const flags=new Map(env),suffix=spec.params.map((p,i)=>{const f=!!(mask&(1<<i));flags.set(p,f);return f?'F':'N';}).join(''),body=rewrite(node.body,flags,new Map());
     const params=node.parameters.map(p=>flags.get(p.name.getText())?ts.factory.updateParameterDeclaration(p,p.modifiers,p.dotDotDotToken,p.name,p.questionToken,p.type,undefined):p);
     variants.push(ts.isMethodDeclaration(node)?ts.factory.updateMethodDeclaration(node,node.modifiers,node.asteriskToken,node.name.text+'_'+suffix,node.questionToken,node.typeParameters,params,node.type,body):ts.factory.updateFunctionDeclaration(node,node.modifiers,node.asteriskToken,node.name.text+'_'+suffix,node.typeParameters,params,node.type,body));
    }return variants;
   }
   if(ts.isTypeOfExpression(node)&&ts.isIdentifier(node.expression)&&env.has(node.expression.text))return ts.factory.createStringLiteral(env.get(node.expression.text)?'function':'number');
   if(ts.isIdentifier(node)&&constants.has(node.text)&&!(ts.isVariableDeclaration(node.parent)&&node.parent.name===node)&&!(ts.isPropertyAccessExpression(node.parent)&&node.parent.name===node))return constants.get(node.text)?ts.factory.createTrue():ts.factory.createFalse();
   if(ts.isBinaryExpression(node)&&[ts.SyntaxKind.EqualsEqualsEqualsToken,ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(node.operatorToken.kind)){
    const a=rewrite(node.left,env,constants),b=rewrite(node.right,env,constants);if(ts.isStringLiteral(a)&&ts.isStringLiteral(b)){const v=(a.text===b.text)===(node.operatorToken.kind===ts.SyntaxKind.EqualsEqualsEqualsToken);return v?ts.factory.createTrue():ts.factory.createFalse();}
   }
   if(ts.isVariableDeclaration(node)&&node.initializer){const init=rewrite(node.initializer,env,constants);if((node.parent.flags&ts.NodeFlags.Const)&&ts.isIdentifier(node.name)&&[ts.SyntaxKind.TrueKeyword,ts.SyntaxKind.FalseKeyword].includes(init.kind))constants.set(node.name.text,init.kind===ts.SyntaxKind.TrueKeyword);return ts.factory.updateVariableDeclaration(node,node.name,node.exclamationToken,node.type,init);}
   if(ts.isConditionalExpression(node)){const cond=rewrite(node.condition,env,constants);if(cond.kind===ts.SyntaxKind.TrueKeyword)return rewrite(node.whenTrue,env,constants);if(cond.kind===ts.SyntaxKind.FalseKeyword)return rewrite(node.whenFalse,env,constants);}
   if(ts.isCallExpression(node)&&(ts.isIdentifier(node.expression)||ts.isPropertyAccessExpression(node.expression)&&node.expression.expression.getText()!=='p')&&specs.has(ts.isIdentifier(node.expression)?node.expression.text:node.expression.name.text)){const method=ts.isPropertyAccessExpression(node.expression),methodName=method?node.expression.name.text:node.expression.text;
    const s=specs.get(methodName),suffix=s.params.map(name=>{const index=s.node.parameters.findIndex(p=>p.name.getText()===name),arg=node.arguments[index];return arg&&callable(arg,env)?'F':'N';}).join('');return ts.factory.updateCallExpression(node,method?ts.factory.updatePropertyAccessExpression(node.expression,node.expression.expression,methodName+'_'+suffix):ts.factory.createIdentifier(methodName+'_'+suffix),node.typeArguments,node.arguments.map(x=>rewrite(x,env,constants)));
   }
   if(ts.isFunctionLike(node))return ts.visitEachChild(node,n=>rewrite(n,env,new Map(constants)),context);
   return ts.visitEachChild(node,n=>rewrite(n,env,constants),context);
  }
  return root=>rewrite(root);
 }]);const out=printer.printFile(result.transformed[0]);result.dispose();return out;}
 return {effect:transform(inputs[0]),library:transform(inputs[1]),names:[...specs.keys()]};
}
