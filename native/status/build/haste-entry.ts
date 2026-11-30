import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../haste';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(116,72,-72,-56);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
