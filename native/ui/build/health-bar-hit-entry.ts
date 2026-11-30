import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../health-bar-hit';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(176,80,-88,-38);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
