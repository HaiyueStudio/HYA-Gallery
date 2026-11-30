import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../tractor-beam';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(136,148,-68,-122);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
