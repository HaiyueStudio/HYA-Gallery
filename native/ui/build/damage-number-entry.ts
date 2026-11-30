import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../damage-number';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(92,84,-38,-60);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
