import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../stunned';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(76,80,-38,-64);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
