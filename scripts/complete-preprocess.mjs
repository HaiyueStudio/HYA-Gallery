import ts from '../../Engine/node_modules/typescript/lib/typescript.js';
/** Lower object updates without changing evaluation or introducing a source interpreter. */
export function preprocessComplete(source){
 const f=ts.createSourceFile('source.js',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS),changes=[];
 const scan=n=>{if(ts.isCallExpression(n)&&n.expression.getText(f)==='Object.assign'&&n.arguments.length===2&&ts.isIdentifier(n.arguments[0])&&ts.isObjectLiteralExpression(n.arguments[1])){const target=n.arguments[0].getText(f),parts=n.arguments[1].properties.map(p=>`${target}.${p.name.getText(f)}=${(p.initializer??p.name).getText(f)}`);changes.push([n.getStart(f),n.end,'('+[...parts,target].join(',')+')']);return;}ts.forEachChild(n,scan);};scan(f);
 for(const[a,b,s]of changes.sort((a,b)=>b[0]-a[0]))source=source.slice(0,a)+s+source.slice(b);return source;
}

/** The upstream impact precomputes eight pixel masks. Evaluate its identical
 * geometry for the requested time instead: no animation-frame cache at runtime. */
export function liveImpactGeometry(source){
 const start=source.indexOf('  // every frame is fixed'),end=source.indexOf('  let t = 0;',start);
 if(start<0||end<0)throw Error('Pinned impact-frame mask layout changed');
 source=source.slice(0,start)+source.slice(end);
 const drawStart=source.indexOf('      const m = masks[f]'),drawEnd=source.indexOf('\n    },',drawStart);
 if(drawStart<0||drawEnd<0)throw Error('Pinned impact-frame draw layout changed');
 return source.slice(0,drawStart)+`      const inv=f===2||f===3, ink=inv?PAPER:INK, paper=inv?INK:PAPER;
      const set=sets[f%2], n=set.length, [jx,jy]=f<4?jit[f%2]:[0,0];
      const reach=f<4?0:Math.pow((f-3)/4.5,1.5),thin=f<4?1:1-(f-3)/5.5;
      p.shade(x0,y0,x0+W,y0+H,(x,y)=>{
        const i=Math.floor(x-x0),j=Math.floor(y-y0);
        if(i<0||j<0||i>=W||j>=H)return;
        const X=x0+i+0.5-jx,Y=y0+j+0.5-jy,rho=Math.hypot(X,Y*1.35),ang=Math.atan2(Y*1.35,X);
        const slot=Math.floor((((ang%TAU)+TAU)%TAU)/(TAU/n));
        let line=false;
        for(let k=-1;k<=1&&!line;k++){
          const l=set[(slot+k+n)%n];let d=(((ang-l.a)%TAU)+TAU)%TAU;if(d>Math.PI)d=TAU-d;
          const inner=l.inner+reach*150,hw=l.w*clamp((rho-inner)/40)*thin;
          line=rho>inner&&d*rho<Math.max(0.5,hw);
        }
        let v=0;
        if(f<4){const r2=Math.hypot(X,Y*1.1),core=spikes(Math.atan2(Y*1.1,X),ph[f])*(f===0?0.85:1+f*0.08);v=r2<core?(r2<4+f?2:1):line?1:2;}
        else v=line?2:0;
        return v===1?ink:v===2?(f<4?paper:PAPER):0;
      });`+source.slice(drawEnd);
}
