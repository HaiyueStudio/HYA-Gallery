import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../sword-slash';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(186,154,-69,-117);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
