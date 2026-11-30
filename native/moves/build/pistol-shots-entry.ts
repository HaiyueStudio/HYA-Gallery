import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../pistol-shots';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(394,92,-119,-80);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
