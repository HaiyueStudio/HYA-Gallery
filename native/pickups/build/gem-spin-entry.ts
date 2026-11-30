import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../gem-spin';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(80,80,-40,-64);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
