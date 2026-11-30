import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../poison-cloud';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(272,116,-136,-94);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
