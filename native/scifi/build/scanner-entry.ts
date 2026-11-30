import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../scanner';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(128,94,-50,-66);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
