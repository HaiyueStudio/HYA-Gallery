import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../rune-circle';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(152,116,-76,-88);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
