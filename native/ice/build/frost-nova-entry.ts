import {configure,p,composite} from '../core';
import {drawNative} from '../frost-nova';
export {parameters,output,dimensions} from '../core';
configure(388,234,-194,-171);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
