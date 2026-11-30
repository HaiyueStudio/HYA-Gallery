import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../coin-spin';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(72,72,-36,-56);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
