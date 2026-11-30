import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../earth-stomp';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(306,158,-58,-136);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
