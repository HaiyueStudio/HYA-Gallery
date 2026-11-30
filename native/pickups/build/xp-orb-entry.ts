import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../xp-orb';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(88,72,-44,-56);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
