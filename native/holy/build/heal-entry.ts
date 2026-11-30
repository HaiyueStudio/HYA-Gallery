import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../heal';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(96,120,-48,-100);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
