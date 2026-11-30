import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../petrified';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(136,90,-68,-72);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
