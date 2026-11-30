import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../slime';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(148,124,-74,-90);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
