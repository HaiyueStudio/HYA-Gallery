import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../arcane-beam';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(280,116,-34,-92);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
