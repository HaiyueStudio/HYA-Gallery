import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../crit-number';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(168,136,-84,-68);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
