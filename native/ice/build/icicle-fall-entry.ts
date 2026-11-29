import {configure,p,composite} from '../core';
import {drawNative} from '../icicle-fall';
export {parameters,output,dimensions} from '../core';
configure(168,136,-84,-108);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
