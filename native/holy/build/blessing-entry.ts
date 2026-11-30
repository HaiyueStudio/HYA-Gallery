import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../blessing';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(96,144,-48,-116);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
