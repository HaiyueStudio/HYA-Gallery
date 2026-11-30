import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../summon-rise';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(192,132,-96,-102);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
