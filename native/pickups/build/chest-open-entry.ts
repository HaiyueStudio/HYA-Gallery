import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../chest-open';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(202,138,-101,-109);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
