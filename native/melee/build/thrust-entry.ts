import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../thrust';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(266,146,-69,-97);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
