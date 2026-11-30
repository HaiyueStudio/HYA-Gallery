import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../shield-block';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(164,120,-48,-96);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
