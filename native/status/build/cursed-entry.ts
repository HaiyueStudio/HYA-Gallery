import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../cursed';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(80,100,-40,-84);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
