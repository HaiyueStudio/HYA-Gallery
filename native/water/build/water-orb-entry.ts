import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../water-orb';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(132,140,-66,-116);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
