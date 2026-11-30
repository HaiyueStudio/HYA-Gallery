import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../feather-burst';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(176,176,-88,-68);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
