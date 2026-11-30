import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../loot-beam';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(112,192,-56,-170);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
