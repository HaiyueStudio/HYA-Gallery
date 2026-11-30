import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../dagger-flurry';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(164,120,-44,-94);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
