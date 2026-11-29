import {round} from './math';
export abstract class Simulation{abstract update(dt:f64):void;}
/** Reproduce createFx's 120 Hz substeps and its authored 30 Hz accumulated frame clock. */
export function advance(sim:Simulation,time:f64):void{const frames=round(time*30);if(abs(time*30-frames)<1e-6){const dt:f64=(1/f64(30))/4;for(let i:f64=0;i<frames;i++)for(let j=0;j<4;j++)sim.update(dt);}else{const n=Math.max(1,Math.ceil(time*120-1e-9)),dt=time/n;for(let i:f64=0;i<n;i++)sim.update(dt);}}
