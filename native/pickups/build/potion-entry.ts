import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../potion';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(72,88,-36,-72);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
