import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../resurrection';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(208,176,-104,-148);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
