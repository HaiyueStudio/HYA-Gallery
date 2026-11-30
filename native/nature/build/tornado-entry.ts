import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../tornado';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(302,274,-151,-205);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
