import {configure,p,composite} from '../core';
import {drawNative} from '../ice-lance';
export {parameters,output,dimensions} from '../core';
configure(208,80,-170,-40);
export function render(time:f64):void{p.reset();drawNative(time%0.8);composite();}
