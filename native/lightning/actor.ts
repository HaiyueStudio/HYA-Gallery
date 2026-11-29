// Static, replaceable artwork input. The base person is never drawn into the skill.
import {ACTOR} from '../ice/freeze-input';
export class Actor{w:i32;h:i32;x:i32;y:i32;pixels:Uint32Array=new Uint32Array(0);edge:Array<Array<f64>>=[];constructor(center:bool=false){this.w=load<i32>(ACTOR+16);this.h=load<i32>(ACTOR+20);this.x=load<i32>(ACTOR+24);this.y=load<i32>(ACTOR+28);this.pixels=new Uint32Array(this.w*this.h);for(let i=0;i<this.pixels.length;i++)this.pixels[i]=load<u32>(ACTOR+32+usize(i*4));for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(this.on(x,y)&&(!this.on(x-1,y)||!this.on(x+1,y)||!this.on(x,y-1)||!this.on(x,y+1)))this.edge.push([this.x+x+(center?.5:0),this.y+y+(center?.5:0)]);}
 on(x:i32,y:i32):bool{return x>=0&&y>=0&&x<this.w&&y<this.h&&this.pixels[y*this.w+x]!=0;}
}
