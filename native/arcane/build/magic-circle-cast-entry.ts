import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../magic-circle-cast';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(216,236,-108,-200);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
