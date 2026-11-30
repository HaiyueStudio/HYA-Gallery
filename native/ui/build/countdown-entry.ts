import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../countdown';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(168,152,-84,-76);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
