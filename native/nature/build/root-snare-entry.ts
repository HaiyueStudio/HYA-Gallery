import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../root-snare';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(144,112,-72,-86);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
