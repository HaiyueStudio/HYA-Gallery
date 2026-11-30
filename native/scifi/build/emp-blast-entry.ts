import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../emp-blast';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(214,178,-107,-115);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
