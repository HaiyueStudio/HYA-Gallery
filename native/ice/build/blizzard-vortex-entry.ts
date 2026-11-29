import {configure,p,composite} from '../core';
import {drawNative} from '../blizzard-vortex';
export {parameters,output,dimensions} from '../core';
configure(144,164,-72,-142);
export function render(time:f64):void{p.reset();drawNative(time%2);composite();}
