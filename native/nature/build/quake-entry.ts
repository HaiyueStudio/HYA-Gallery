import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../quake';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(400,216,-200,-144);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
