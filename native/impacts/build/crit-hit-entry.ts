import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../crit-hit';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(254,174,-103,-125);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
