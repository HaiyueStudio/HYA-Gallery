import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../coin-drop';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(182,110,-91,-89);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
