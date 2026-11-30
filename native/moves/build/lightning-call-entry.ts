import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../lightning-call';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(306,282,-50,-239);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
