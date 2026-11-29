import {configure,p,composite} from '../core';
import {drawNative,postComposite} from '../fire-ring';
export {parameters,output,dimensions} from '../core';
configure(314,144,-157,-100);
export function render(time:f64):void{p.reset();drawNative(time);composite();postComposite();}
