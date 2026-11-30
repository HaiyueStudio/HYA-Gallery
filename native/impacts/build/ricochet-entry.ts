import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../ricochet';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(248,100,-72,-68);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
