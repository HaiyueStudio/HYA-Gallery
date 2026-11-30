import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../quest-complete';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(220,108,-110,-54);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
