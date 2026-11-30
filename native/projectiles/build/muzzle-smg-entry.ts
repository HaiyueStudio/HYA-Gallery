import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../muzzle-smg';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(150,110,-75,-85);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
