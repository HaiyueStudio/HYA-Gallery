import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../rain-splash';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(192,96,-96,-58);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
