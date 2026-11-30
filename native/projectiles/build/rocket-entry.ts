import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../rocket';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(400,188,-308,-98);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
