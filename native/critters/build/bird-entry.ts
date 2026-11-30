import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../bird';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(128,96,-64,-48);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
