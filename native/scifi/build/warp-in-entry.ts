import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../warp-in';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(220,196,-110,-142);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
