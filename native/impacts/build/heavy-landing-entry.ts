import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../heavy-landing';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(192,96,-96,-68);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
