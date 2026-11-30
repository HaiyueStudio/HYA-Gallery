import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../power-star';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(104,100,-52,-84);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
