import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../snake';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(152,72,-76,-56);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
