import {configure,p,composite} from '../core';
import {drawNative} from '../campfire';
export {parameters,output,dimensions} from '../core';
configure(144,153,-72,-129);
export function render(time:f64):void{p.reset();drawNative(time%3);composite();}
