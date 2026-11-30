import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../arcane-missiles';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(256,132,-34,-96);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
