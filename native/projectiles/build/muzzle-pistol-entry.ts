import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../muzzle-pistol';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(134,110,-63,-85);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
