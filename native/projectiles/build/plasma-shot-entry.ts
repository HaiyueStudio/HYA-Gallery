import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../plasma-shot';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(320,236,-196,-118);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
