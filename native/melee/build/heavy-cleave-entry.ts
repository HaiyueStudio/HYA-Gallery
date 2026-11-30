import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../heavy-cleave';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(224,132,-76,-104);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
