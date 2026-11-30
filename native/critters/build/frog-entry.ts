import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../frog';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(128,104,-64,-88);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
