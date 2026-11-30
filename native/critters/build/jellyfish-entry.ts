import {configure,canvas,composite} from '../../complete/runtime';
import {drawNative} from '../jellyfish';
export {parameters,output,dimensions} from '../../complete/runtime';
configure(112,136,-56,-46);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
