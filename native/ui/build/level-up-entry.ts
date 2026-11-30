import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../level-up';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(192,154,-96,-122);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
