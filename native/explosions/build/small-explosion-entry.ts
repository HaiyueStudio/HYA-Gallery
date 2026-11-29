import {configure,p,composite} from '../core';
import {drawNative} from '../small-explosion';
export {parameters,output,dimensions} from '../core';
configure(436,353,-218,-283);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
