import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../muzzle-shotgun';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(198,126,-63,-101);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
