import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../double-slash';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(180,124,-52,-100);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
