import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../claw-swipe';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(144,112,-44,-92);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
