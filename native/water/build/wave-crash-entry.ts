import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../wave-crash';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(240,120,-120,-94);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
