import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../hit-spark';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(168,112,-60,-80);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
