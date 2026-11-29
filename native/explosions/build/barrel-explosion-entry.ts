import {configure,p,composite} from '../core';
import {drawNative} from '../barrel-explosion';
export {parameters,output,dimensions} from '../core';
configure(316,256,-158,-212);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
