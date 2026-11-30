import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../geyser';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(280,264,-140,-194);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
