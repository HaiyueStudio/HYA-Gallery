import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../heart-lost';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(112,104,-56,-42);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
