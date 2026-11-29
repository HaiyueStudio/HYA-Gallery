import {configure,p,composite} from '../core';
import {drawNative} from '../big-explosion';
export {parameters,output,dimensions} from '../core';
configure(376,316,-188,-270);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
