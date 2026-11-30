import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../fountain';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(136,120,-68,-104);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
