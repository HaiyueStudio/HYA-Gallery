import {configure,canvas,composite} from '../../portable/runtime';
import {drawNative} from '../slash-wipe';
export {parameters,output,dimensions} from '../../portable/runtime';
configure(320,180,0,0);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
