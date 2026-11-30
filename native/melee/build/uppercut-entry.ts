import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../uppercut';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(148,144,-56,-118);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
