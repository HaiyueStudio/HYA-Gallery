import {configure,p,composite} from '../core';
import {drawNative} from '../plasma-ball';
export {parameters,output,dimensions} from '../core';
configure(128,120,-64,-104);
export function render(time:f64):void{p.reset();drawNative(time%3);composite();}
