import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../bullet-tracer';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(312,152,-240,-74);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
