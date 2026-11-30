import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../charmed';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(76,92,-38,-76);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
