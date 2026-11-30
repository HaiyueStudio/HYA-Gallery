import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../smite';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(240,192,-120,-156);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
