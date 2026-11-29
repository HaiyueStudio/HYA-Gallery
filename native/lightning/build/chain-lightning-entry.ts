import {configure,p,composite} from '../core';
import {drawNative} from '../chain-lightning';
export {parameters,output,dimensions} from '../core';
configure(264,120,-48,-90);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
