import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../confused';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(76,94,-38,-78);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
