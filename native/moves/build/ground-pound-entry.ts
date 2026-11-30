import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../ground-pound';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(320,220,-160,-176);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
