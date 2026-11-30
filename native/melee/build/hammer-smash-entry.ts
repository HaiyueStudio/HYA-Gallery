import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../hammer-smash';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(224,128,-88,-100);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
