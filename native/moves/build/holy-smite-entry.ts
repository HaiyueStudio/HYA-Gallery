import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../holy-smite';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(268,198,-50,-159);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
