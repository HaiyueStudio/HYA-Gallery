import {configure,p,composite} from '../core';
import {drawNative} from '../grenade';
export {parameters,output,dimensions} from '../core';
configure(316,216,-168,-178);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
