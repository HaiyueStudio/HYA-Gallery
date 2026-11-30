import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../jetpack';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(134,154,-67,-49);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
