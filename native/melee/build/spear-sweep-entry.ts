import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../spear-sweep';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(232,100,-112,-78);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
