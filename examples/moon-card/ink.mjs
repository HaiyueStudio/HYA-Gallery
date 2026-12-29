// Recreate only the static printed layer. Runtime motion and lighting live in the HYA shader.
import {createRequire} from 'node:module';
import {writeFile} from 'node:fs/promises';
const {chromium}=createRequire(new URL('../../../UI/package.json',import.meta.url))('playwright');
const browser=await chromium.launch({channel:'chrome',headless:true});
try {
  const page=await browser.newPage();
  const data=await page.evaluate(()=>{
    const canvas=document.createElement('canvas');
    canvas.width=1520; canvas.height=2160;
    const c=canvas.getContext('2d');
    c.scale(2,2);
    c.textAlign='center'; c.textBaseline='middle';
    const sans='"Microsoft YaHei", sans-serif';
    function type(text,x,y,font,color,width=720){
      c.font=font; c.fillStyle=color; c.fillText(text,x,y,width);
    }
    function path(d,color){
      c.fillStyle=color; c.fill(new Path2D(d));
    }
    const pearl=c.createLinearGradient(0,599,0,660);
    pearl.addColorStop(0,'#ffffff');pearl.addColorStop(.55,'#f6ecda');pearl.addColorStop(1,'#ded3b9');
    c.save();
    c.font='bold 65px '+sans;
    c.lineJoin='round'; c.lineWidth=4;
    c.strokeStyle='rgba(32,37,66,.78)'; c.shadowColor='#0b1434';c.shadowBlur=13;c.shadowOffsetY=5;
    c.strokeText('海月',380,633); c.shadowBlur=0;c.shadowOffsetY=0;
    c.fillStyle=pearl;c.fillText('海月',380,633);c.restore();
    type('Hero',380,687,'bold 16px Georgia','#505467');
    // Skill and sacrifice sigil.
    c.save();c.translate(71,779);
    path('M0 -20 C-19 -21 -24 -3 -13 6 L-9 11 L-4 11 L-1 15 L3 15 L6 11 L11 11 L13 6 C26 -5 16 -20 0 -20 M-8 -10 L0 -4 L7 -11 L11 -7 L4 0 L10 6 L5 9 L0 4 L-5 9 L-9 6 L-4 0 L-11 -6 Z M-11 15 L11 15 L5 21 L-5 21 Z','#fff9f3');
    c.restore();
    type('牺牲：',173,777,'900 43px '+sans,'#fff6ed',144);
    type('将等级最高的敌人困入',479,777,'500 43px '+sans,'#f6edf0',485);
    type('水月幻境4秒，并造成等同于海月',380,838,'500 43px '+sans,'#f6edf0',697);
    type('生命值的法术伤害。',380,899,'500 43px '+sans,'#f6edf0',495);
    const charcoal='#454c63';
    c.textAlign='left'; type('HERO NO. 83',37,1041,'bold 18px Arial',charcoal,154);
    c.textAlign='right';type('HONOR OF KINGS: ACE',721,1041,'bold 17px Arial',charcoal,210);
    path('M37 1002 L47 1002 L54 1007 L61 1002 L71 1002 L71 1019 L58 1019 L54 1023 L50 1019 L37 1019 Z',charcoal);
    path('M722 1002 L722 1020 L710 1015 L706 1021 L696 1010 L706 1001 L710 1007 Z',charcoal);
    return canvas.toDataURL().split(',')[1];
  });
  await writeFile(new URL('art/ink.png',import.meta.url),Buffer.from(data,'base64'));
} finally {await browser.close();}
