import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../arcane-orb';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(152,128,-76,-112);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
