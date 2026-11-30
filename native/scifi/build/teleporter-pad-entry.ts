import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../teleporter-pad';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(112,120,-56,-100);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
