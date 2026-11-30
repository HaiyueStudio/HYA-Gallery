import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../divine-shield';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(128,124,-64,-88);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
