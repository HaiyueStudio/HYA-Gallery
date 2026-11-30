import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../rocket-launcher';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(496,260,-186,-206);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
