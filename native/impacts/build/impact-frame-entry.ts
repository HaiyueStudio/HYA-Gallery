import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../impact-frame';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(388,248,-194,-124);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
