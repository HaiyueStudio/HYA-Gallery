import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../healing-bloom';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(140,136,-70,-116);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
