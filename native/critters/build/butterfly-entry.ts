import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../butterfly';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(144,104,-72,-52);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
