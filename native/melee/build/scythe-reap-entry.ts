import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../scythe-reap';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(200,132,-92,-106);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
