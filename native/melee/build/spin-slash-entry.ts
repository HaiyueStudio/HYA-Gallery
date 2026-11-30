import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../spin-slash';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(262,158,-131,-111);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
