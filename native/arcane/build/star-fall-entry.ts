import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../star-fall';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(248,188,-132,-158);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
