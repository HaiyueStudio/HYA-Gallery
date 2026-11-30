import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../acid-splash';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(200,132,-100,-108);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
