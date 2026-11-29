import {configure,p,composite} from '../core';
import {drawNative} from '../snowflake-burst';
export {parameters,output,dimensions} from '../core';
configure(156,136,-78,-114);
export function render(time:f64):void{p.reset();drawNative(time);composite();}
