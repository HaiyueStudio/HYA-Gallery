import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../blunt-hit';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(162,122,-81,-89);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
