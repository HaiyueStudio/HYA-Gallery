import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../soul-rise';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(152,196,-76,-154);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
