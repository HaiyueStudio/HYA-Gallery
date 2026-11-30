import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../boulder';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(290,146,-53,-117);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
