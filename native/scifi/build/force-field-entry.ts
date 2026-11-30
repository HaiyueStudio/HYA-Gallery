import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../force-field';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(236,156,-102,-110);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
