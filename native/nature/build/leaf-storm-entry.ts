import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../leaf-storm';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(128,120,-64,-100);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
