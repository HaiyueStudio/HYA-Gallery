import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../meteor-call';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(396,256,-100,-220);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
