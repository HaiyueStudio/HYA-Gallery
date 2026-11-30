import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../arrow-shot';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(316,90,-46,-74);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
