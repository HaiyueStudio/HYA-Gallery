import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../poisoned';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(88,80,-44,-62);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
