import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../heart-pickup';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(72,76,-36,-60);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
