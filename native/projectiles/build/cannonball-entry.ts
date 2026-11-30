import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../cannonball';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(234,142,-61,-115);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
