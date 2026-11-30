import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../water-jet';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(300,192,-70,-88);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
