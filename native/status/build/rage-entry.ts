import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../rage';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(96,96,-48,-78);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
