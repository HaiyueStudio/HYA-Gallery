import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../homing-missile';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(264,156,-168,-128);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
