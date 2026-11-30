import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../waterfall';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(234,226,-117,-163);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
