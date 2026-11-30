import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../fish-school';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(152,96,-76,-48);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
