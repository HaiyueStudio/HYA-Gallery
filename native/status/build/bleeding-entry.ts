import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../bleeding';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(76,72,-38,-54);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
