import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../exclamation';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(100,120,-50,-100);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
