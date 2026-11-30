import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../coin-collect';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(202,142,-73,-115);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
