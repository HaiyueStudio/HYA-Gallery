import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../drip';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(138,154,-69,-111);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
