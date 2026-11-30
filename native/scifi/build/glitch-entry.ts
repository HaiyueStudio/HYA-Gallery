import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../glitch';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(104,80,-52,-62);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
