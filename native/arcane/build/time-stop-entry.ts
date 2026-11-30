import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../time-stop';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(212,152,-106,-126);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
