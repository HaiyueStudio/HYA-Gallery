import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../slowed';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(80,92,-40,-76);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
