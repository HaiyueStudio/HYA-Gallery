import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../dissolve-burn';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(112,128,-56,-108);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
