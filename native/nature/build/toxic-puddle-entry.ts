import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../toxic-puddle';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(226,150,-113,-111);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
