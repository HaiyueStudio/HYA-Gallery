import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../bubbles';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(120,128,-60,-112);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
