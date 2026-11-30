import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../ghost';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(124,128,-62,-104);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
