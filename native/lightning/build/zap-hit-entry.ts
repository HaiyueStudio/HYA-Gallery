import {configure,p,composite} from '../core';
import {drawNative} from '../zap-hit';
export {parameters,output,dimensions} from '../core';
configure(160,128,-84,-64);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
