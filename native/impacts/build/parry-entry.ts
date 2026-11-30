import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../parry';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(240,152,-120,-116);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
