import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../sleep';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(76,98,-34,-82);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
