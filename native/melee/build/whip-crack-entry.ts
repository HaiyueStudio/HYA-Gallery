import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../whip-crack';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(270,158,-69,-107);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
