import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../spell-charge';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(136,102,-52,-88);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
