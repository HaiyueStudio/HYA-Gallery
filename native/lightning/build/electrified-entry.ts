import {configure,p,composite} from '../core';
import {drawNative} from '../electrified';
export {parameters,output,dimensions} from '../core';
configure(124,108,-62,-84);
export function render(time:f64):void{p.reset();drawNative(time%2);composite();}
