import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../splash';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(192,116,-96,-86);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
