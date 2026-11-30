import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../laser-bolt';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(176,80,-132,-40);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
