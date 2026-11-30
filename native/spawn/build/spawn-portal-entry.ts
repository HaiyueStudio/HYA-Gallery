import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../spawn-portal';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(248,190,-124,-142);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
