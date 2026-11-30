import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../portal';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(192,156,-96,-126);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
