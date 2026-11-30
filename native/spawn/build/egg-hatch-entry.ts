import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../egg-hatch';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(136,112,-68,-92);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
