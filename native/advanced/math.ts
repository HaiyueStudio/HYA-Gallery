// Native ports of pinned pixelfx math/color; MIT. See THIRD_PARTY_NOTICES.txt.
@external('math','sin') export declare function sin(x:f64):f64;
@external('math','cos') export declare function cos(x:f64):f64;
@external('math','atan2') export declare function atan2(y:f64,x:f64):f64;
@external('math','pow') export declare function pow(x:f64,y:f64):f64;
@external('math','exp') export declare function exp(x:f64):f64;
@external('math','hypot') export declare function hypot(x:f64,y:f64):f64;
export const TAU:f64=Math.PI*2,WHITE:u32=0xffffffff;
export function clamp(v:f64,a:f64=0,b:f64=1):f64{return Math.max(a,Math.min(b,v));}
export function round(v:f64):f64{return Math.floor(v+.5);}
export function wrap(v:f64,n:f64):f64{return ((v%n)+n)%n;}
export function smooth(a:f64,b:f64,v:f64):f64{const u=clamp((v-a)/(b-a));return u*u*(3-2*u);}
export function rgb(r:f64,g:f64,b:f64):u32{return 0xff000000|(<u32>r&255)|((<u32>g&255)<<8)|((<u32>b&255)<<16);}
export function mix(a:u32,b:u32,t:f64):u32{t=clamp(t);return rgb(f64(a&255)+(f64(b&255)-f64(a&255))*t,f64((a>>8)&255)+(f64((b>>8)&255)-f64((a>>8)&255))*t,f64((a>>16)&255)+(f64((b>>16)&255)-f64((a>>16)&255))*t);}
export function scale(c:u32,k:f64):u32{return rgb(Math.min(255,(c&255)*k),Math.min(255,((c>>8)&255)*k),Math.min(255,((c>>16)&255)*k));}
function hashStep(h:u32,n:f64):u32{h=(h^u32(i32(n)))*0x85ebca6b;h^=h>>13;h*=0xc2b2ae35;h^=h>>16;return h;}
export function hash(a:f64,b:f64=NaN,c:f64=NaN,d:f64=NaN):u32{let h=hashStep(0x9e3779b9,a);if(!isNaN(b))h=hashStep(h,b);if(!isNaN(c))h=hashStep(h,c);if(!isNaN(d))h=hashStep(h,d);return h;}
export function rand(a:f64,b:f64=NaN,c:f64=NaN,d:f64=NaN):f64{return f64(hash(a,b,c,d))/4294967296;}
export class Rng{ s:u32; constructor(seed:u32=1){this.s=seed?seed:1;} next():f64{let t=this.s+=0x6d2b79f5;t=(t^(t>>15))*(t|1);t^=t+(t^(t>>7))*(t|61);return f64(t^(t>>14))/4294967296;} range(a:f64,b:f64):f64{return a+(b-a)*this.next();} chance(p:f64):bool{return this.next()<p;} gauss():f64{return (this.next()+this.next()+this.next()+this.next()-2)*1.732;} sign():f64{return this.next()<.5?-1:1;} }
export function hex24(n:u32):u32{return 0xff000000|((n&255)<<16)|(n&0xff00)|(n>>16);}
export function noise(x:f64,seed:f64=0):f64{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f),a=rand(i,seed),b=rand(i+1,seed);return (a+(b-a)*u)*2-1;}
export function pnoise(x:f64,period:f64,seed:f64=0):f64{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f),a=rand(wrap(i,period),seed),b=rand(wrap(i+1,period),seed);return (a+(b-a)*u)*2-1;}
export function NL(t:f64,D:f64,rate:f64,seed:f64=0,off:f64=0):f64{if(!D)return noise(t*rate+off,seed);const p=Math.max(1,round(rate*D));return pnoise((t/D)*p+off,p,seed);}
export function rng(seed:f64,i:f64):Rng{return new Rng(hash(seed,i));}
export function ri(r:Rng,a:f64,b:f64):i32{return i32(Math.floor(r.range(a,b+1)));}
