import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../fireball-throw';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(372,260,-72,-206);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
