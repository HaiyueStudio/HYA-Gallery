import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../laser-grid';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(144,100,-72,-84);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
