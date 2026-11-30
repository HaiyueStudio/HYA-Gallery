import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../bullet-impact';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(188,136,-134,-102);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
