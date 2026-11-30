import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../flying-skull';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(144,180,-72,-144);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
