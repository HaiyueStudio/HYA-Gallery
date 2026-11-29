import {configure,p,composite} from '../../ice/core';
import {drawNative} from '../training-dummy';
export {parameters,output,dimensions} from '../../ice/core';
configure(80,88,-40,-76);
export function render(time:f64):void{p.reset();drawNative(time%2);composite();}
