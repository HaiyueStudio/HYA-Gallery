import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../dash-strike';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(388,172,-74,-144);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
