import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../disintegrate';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(192,116,-56,-94);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
