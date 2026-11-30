import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../ice-lance-throw';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(326,152,-94,-142);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
