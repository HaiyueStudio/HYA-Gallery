import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../sword-combo';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(280,166,-80,-138);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
