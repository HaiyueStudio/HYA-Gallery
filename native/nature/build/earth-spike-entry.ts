import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../earth-spike';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(338,216,-169,-165);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
