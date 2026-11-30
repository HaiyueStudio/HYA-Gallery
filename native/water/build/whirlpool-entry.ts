import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../whirlpool';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(144,100,-72,-50);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
