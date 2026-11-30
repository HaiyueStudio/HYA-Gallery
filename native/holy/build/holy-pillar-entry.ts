import {configure,canvas,composite} from '../../magic/runtime';
import {drawNative} from '../holy-pillar';
export {parameters,output,dimensions} from '../../magic/runtime';
configure(214,254,-107,-215);
export function render(time:f64):void{canvas.reset();drawNative(time);composite();}
