import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../poof';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(128,108,-64,-88);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
