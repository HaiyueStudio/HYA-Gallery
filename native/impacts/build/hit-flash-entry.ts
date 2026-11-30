import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../hit-flash';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(102,86,-51,-65);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
