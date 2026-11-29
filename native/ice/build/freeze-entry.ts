import {configure,p,composite} from '../core';
import {drawNative} from '../freeze';
export {parameters,output,dimensions} from '../core';
configure(192,144,-96,-116);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
