import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../magic-missile';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(314,218,-77,-157);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
