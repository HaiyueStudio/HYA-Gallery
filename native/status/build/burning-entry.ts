import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../burning';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(88,96,-44,-78);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
