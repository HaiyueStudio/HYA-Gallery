import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../combo-counter';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(228,120,-114,-60);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
