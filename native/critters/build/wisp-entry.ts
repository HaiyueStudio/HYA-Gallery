import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../wisp';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(174,150,-87,-119);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
