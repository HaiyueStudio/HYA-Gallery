import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../ripples';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(152,68,-76,-38);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
