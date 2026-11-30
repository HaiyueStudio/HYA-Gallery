import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../halo';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(72,96,-36,-78);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
