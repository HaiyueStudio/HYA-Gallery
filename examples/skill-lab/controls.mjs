import {encodeAnimationBinary,parseAnimation} from '@haiyue/animation-spec';

import {cueTime,describe} from './timing.mjs';

const $=q=>document.querySelector(q);
const icons=[
 ['#98d8ff','M32 5C6 3 0 33 31 36C8 27 14 13 32 5ZM26 1C19 1 6 6 5 19M26 17L26 25M22 21H30'],
 ['#ffad76','M4 34L31 7L29 16L37 3L21 9L30 8M4 26L17 13M15 33L26 23M5 18L11 12'],
 ['#bfaaff','M24 3L9 23H19L15 37L32 15H22ZM7 8L13 12M30 29L36 32M32 5L30 9'],
 ['#ffabc9','M20 32C9 21 14 12 20 4C26 12 31 21 20 32ZM20 32Q1 34 3 15Q10 16 14 20M20 32Q39 34 37 15Q30 16 26 20M8 35Q20 39 32 35'],
 ['#f286ae','M3 34L13 19L20 18L24 12L37 5L23 22L16 23ZM8 12L11 16L5 16ZM29 29L35 24L34 32Z'],
 ['#8edfff','M2 33L11 14L13 24L22 3L23 25L34 12L29 32ZM11 31L20 11M5 9L7 12M30 5L28 9'],
 ['#74fff0','M3 36L25 14L28 7L37 3L33 12L26 15ZM4 22L17 9L19 5L24 3L21 9ZM16 36L31 21L37 17L35 23Z'],
 ['#d9baff','M20 2V38M4 11L36 29M4 29L36 11M15 6L20 11L25 6M15 34L20 29L25 34M5 17L12 15L10 8M30 32L28 25L35 23M5 23L12 25L10 32M30 8L28 15L35 17M20 14L26 17V23L20 26L14 23V17Z'],
 ['#a3caff','M20 3L35 9L33 25L20 37L7 25L5 9ZM20 3L14 14L21 21L17 28L20 37M7 24L21 21L35 9'],
 ['#90f4ff','M32 12C42 0 1 4 3 11S33 17 36 11M8 17C15 23 38 20 32 17M29 22C29 27 11 25 11 22M14 28Q22 31 25 27L17 37']
];
export function navigation(skills,active){
  $('#name').textContent=active.name+(active.caption?' · '+active.caption:'');
  $('.tools span').textContent=active.id==='ward'?'点击护盾触发冲击':'3D  /  拖动旋转';
  $('.layout').classList.toggle('legacy',!active.featured);
  $(active.winter?'#winter':'#classic').setAttribute('aria-current','page');
  $('#more').onchange=e=>{location.search='?fx='+e.target.value};
  for(const [i,item] of skills.entries()){
    if(!item.featured){
      const opt=new Option(item.name,item.id);
      $('#more').add(opt);
      if(active===item)opt.selected=true;
      continue;
    }
    if(Boolean(item.winter)!==Boolean(active.winter))continue;
    const link=document.createElement('a');
    link.href='?fx='+item.id;
    if(active===item)link.setAttribute('aria-current','true');
    const [color,path]=icons[i];
    link.style.color=color;
    link.innerHTML='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="'+path+'"/></svg><div><b>'+item.name+'</b><small>'+item.caption+'</small></div>';
    $('nav').append(link);
  }
}
export function configured(bytes,parse,values){
  const doc=structuredClone(parseAnimation(bytes,parse));
  const component=doc.nodes[0].components[0];
  for(const p of component.parameters){
    const value=p.slot===3?0:values[p.slot];
    p.value=p.initial=value;
    component.presets[0].values[p.slot]=value;
  }
  describe(doc);
  return encodeAnimationBinary(doc,parse);
}
export function configure(skill,instance,player,seek,bytes,parse){
  const {id,knobs,poses,duration}=skill;
  $('#duration').textContent='/ '+duration.toFixed(2)+' s';
  $('#speed').onchange=e=>player.setSpeed(Number(e.target.value));
  $('#restart').onclick=()=>{player.seek(0);player.play()};
  addEventListener('keydown',e=>{
    if(e.target.matches('input,select,button,a')||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      seek((Math.round(player.currentTime*60)+(e.key==='ArrowRight'?1:-1))/60);
    }
    if(e.code==='Space'){e.preventDefault();$('#play').click();}
  });
  if(!knobs)return;
  const values=parseAnimation(bytes,parse).nodes[0].components[0].parameters.map(k=>k.value);
  const sync=[];
  const marker=$('#track i');
  marker.hidden=$('#cue').hidden=false;
  $('#cue').onclick=()=>seek(cueTime(id,values));
  function refresh(){
    const at=cueTime(id,values);
    marker.style.setProperty('--hit',100*at/duration+'%');
    const frame=Math.round(at*60);
    const label=id==='bloom'?'盛放':id==='riftcut'?'裂开':'命中';
    $('#cue').textContent=label+'帧';
    $('.meta').textContent=label+' '+at.toFixed(3)+' s  ·  第 '+frame+' 帧 / 60 fps';
    for(const fn of sync)fn();
  }
  function change(slot,value){
    const {min,max,step}=knobs[slot];
    if(!Number.isFinite(value))return;
    const target=Math.min(max,Math.max(min,Number((Math.round(value/step)*step).toFixed(3))));
    if(values[slot]!==target)instance.setParameter(slot,target);
    values[slot]=target;
  }
  for(const [slot,k] of knobs.entries()){
    if(slot===3)continue;
    const field=document.createElement('div');
    const binary=k.min===0&&k.max===1&&k.step===1;
    field.className='control';
    const label=document.createElement('label');
    label.htmlFor='param'+slot;
    label.textContent=k.name+(k.unit?' ('+k.unit+')':'');
    const pair=document.createElement('div');
    pair.className='pair';
    const number=document.createElement('input');
    number.type=binary?'checkbox':'number';
    number.id=label.htmlFor;
    pair.append(label,number);field.append(pair);
    if(binary){
      number.onchange=()=>{change(slot,Number(number.checked));refresh()};
      sync.push(()=>number.checked=Boolean(values[slot]));
    }else{
      const slider=document.createElement('input');
      slider.type='range';
      slider.setAttribute('aria-label',k.name+'滑块');
      for(const el of [slider,number]){
        el.min=k.min;el.max=k.max;el.step=k.step;
      }
      slider.oninput=()=>{change(slot,slider.valueAsNumber);refresh()};
      number.onchange=()=>{change(slot,number.valueAsNumber);refresh()};
      number.onkeydown=e=>{if(e.key==='Enter')number.blur()};
      sync.push(()=>{slider.value=values[slot];number.value=values[slot]});
      field.append(slider);
    }
    $('#controls').append(field);
  }
  if(poses){
    $('.presets').hidden=false;
    for(const [name,angle,arc,reverse,tilt] of poses){
      const button=document.createElement('button');
      button.textContent=name;
      button.onclick=()=>{
        change(1,angle);change(2,arc);change(4,reverse);change(6,tilt);
        refresh();
        if(player.playing)player.seek(0);else seek(.144+values[7]);
      };
      sync.push(()=>button.setAttribute('aria-current',String(values[1]===angle&&values[2]===arc&&values[4]===reverse&&values[6]===tilt)));
      $('.presets').append(button);
    }
  }
  $('#reset').onclick=()=>{
    knobs.forEach((k,i)=>{if(i!==3)change(i,k.initial)});
    refresh();
  };
  const save=$('a[download]');
  save.addEventListener('click',e=>{
    e.preventDefault();
    const result=configured(bytes,parse,values);
    const url=URL.createObjectURL(new Blob([result],{type:'application/vnd.haiyue.animation'}));
    const anchor=document.createElement('a');
    anchor.href=url;anchor.download=id+'.hya';anchor.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  });
  refresh();
}
