import {configure,p,composite} from '../core';
import {drawNative} from '../lightning-strike';
export {parameters,output,dimensions} from '../core';
configure(256,280,-128,-236);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
