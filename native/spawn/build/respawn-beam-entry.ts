import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../respawn-beam';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(156,178,-78,-150);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
