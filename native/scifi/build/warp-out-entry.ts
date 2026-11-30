import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../warp-out';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(144,184,-72,-136);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
