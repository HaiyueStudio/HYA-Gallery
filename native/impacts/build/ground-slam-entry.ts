import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../ground-slam';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(388,308,-194,-214);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
