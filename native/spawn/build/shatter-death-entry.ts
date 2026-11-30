import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../shatter-death';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(188,112,-92,-92);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
