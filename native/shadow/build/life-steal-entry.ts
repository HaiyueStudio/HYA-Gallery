import {configure,p,composite} from '../core';
import {drawNative} from '../life-steal';
export {parameters,output,dimensions} from '../core';
configure(200,116,-44,-100);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
