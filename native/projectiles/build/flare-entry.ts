import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../flare';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(288,368,-144,-294);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
