import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../achievement';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(236,88,-118,-44);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
