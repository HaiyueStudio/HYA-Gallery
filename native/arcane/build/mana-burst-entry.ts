import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../mana-burst';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(224,166,-112,-132);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
