import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../arrow';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(128,48,-100,-24);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
