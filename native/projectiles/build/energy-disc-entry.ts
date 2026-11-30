import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../energy-disc';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(312,244,-188,-122);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
