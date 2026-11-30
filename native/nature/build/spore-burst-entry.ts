import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../spore-burst';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(228,148,-114,-126);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
