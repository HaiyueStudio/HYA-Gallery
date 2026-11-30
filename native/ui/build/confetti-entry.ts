import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../confetti';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(216,156,-108,-134);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
