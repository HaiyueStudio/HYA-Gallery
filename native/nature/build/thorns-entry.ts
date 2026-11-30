import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../thorns';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(254,114,-59,-89);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
