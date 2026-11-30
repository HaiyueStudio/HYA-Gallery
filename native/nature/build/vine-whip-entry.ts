import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../vine-whip';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(232,144,-68,-122);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
