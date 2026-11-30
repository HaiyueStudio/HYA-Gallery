// Independent adaptive stable merge sort. Comparator calls follow V8's TimSort order,
// including gallop orientation, so a seeded procedural comparator consumes the same RNG.
export function stableSort<T>(values:Array<T>,compare:(a:T,b:T)=>f64):Array<T>{new AdaptiveSort<T>(values,compare).run();return values;}
class AdaptiveSort<T>{
 bases:Array<i32>=[];sizes:Array<i32>=[];gallop:i32=7;
 constructor(public a:Array<T>,public compare:(a:T,b:T)=>f64){}
 run():void{const n=this.a.length;let m=n,r:i32=0;while(m>=64){r|=m&1;m>>=1;}m+=r;let low:i32=0;
  while(low<n){let end=low+1;if(end<n){const down=this.compare(this.a[end++],this.a[low])<0;while(end<n&&(down?this.compare(this.a[end],this.a[end-1])<0:this.compare(this.a[end],this.a[end-1])>=0))end++;if(down)for(let l=low,h=end-1;l<h;l++,h--){const v=this.a[l];this.a[l]=this.a[h];this.a[h]=v;}}
   const forced=min(n,low+m);if(end<forced){for(let i=end;i<forced;i++){const value=this.a[i];let l=low,h=i;while(l<h){const k=l+((h-l)>>1);if(this.compare(value,this.a[k])<0)h=k;else l=k+1;}for(let j=i;j>l;j--)this.a[j]=this.a[j-1];this.a[l]=value;}end=forced;}
   this.bases.push(low);this.sizes.push(end-low);low=end;
   while(this.sizes.length>1){let i=this.sizes.length-2;if((i>0&&this.sizes[i-1]<=this.sizes[i]+this.sizes[i+1])||(i>1&&this.sizes[i-2]<=this.sizes[i-1]+this.sizes[i])){if(this.sizes[i-1]<this.sizes[i+1])i--;}else if(this.sizes[i]>this.sizes[i+1])break;this.merge(i);}
  }while(this.sizes.length>1){let i=this.sizes.length-2;if(i>0&&this.sizes[i-1]<this.sizes[i+1])i--;this.merge(i);}
 }
 left(a:Array<T>,key:T,base:i32,n:i32,hint:i32):i32{let last:i32=0,off:i32=1;if(this.compare(a[base+hint],key)<0){const cap=n-hint;while(off<cap&&this.compare(a[base+hint+off],key)<0){last=off;off=off*2+1;}off=min(off,cap);last+=hint;off+=hint;}else{const cap=hint+1;while(off<cap&&this.compare(a[base+hint-off],key)>=0){last=off;off=off*2+1;}off=min(off,cap);const t=last;last=hint-off;off=hint-t;}last++;while(last<off){const k=last+((off-last)>>1);if(this.compare(a[base+k],key)<0)last=k+1;else off=k;}return off;}
 right(a:Array<T>,key:T,base:i32,n:i32,hint:i32):i32{let last:i32=0,off:i32=1;if(this.compare(key,a[base+hint])<0){const cap=hint+1;while(off<cap&&this.compare(key,a[base+hint-off])<0){last=off;off=off*2+1;}off=min(off,cap);const t=last;last=hint-off;off=hint-t;}else{const cap=n-hint;while(off<cap&&this.compare(key,a[base+hint+off])>=0){last=off;off=off*2+1;}off=min(off,cap);last+=hint;off+=hint;}last++;while(last<off){const k=last+((off-last)>>1);if(this.compare(key,a[base+k])<0)off=k;else last=k+1;}return off;}
 merge(i:i32):void{let x=this.bases[i],n=this.sizes[i],y=this.bases[i+1],m=this.sizes[i+1];this.sizes[i]=n+m;this.bases.splice(i+1,1);this.sizes.splice(i+1,1);const skip=this.right(this.a,this.a[y],x,n,0);x+=skip;n-=skip;if(!n)return;m=this.left(this.a,this.a[x+n-1],y,m,m-1);if(!m)return;if(n<=m)this.low(x,n,y,m);else this.high(x,n,y,m);}
 copy(from:Array<T>,start:i32,to:Array<T>,dest:i32,n:i32):void{if(from===to&&dest>start)for(let i=n-1;i>=0;i--)to[dest+i]=from[start+i];else for(let i:i32=0;i<n;i++)to[dest+i]=from[start+i];}
 low(x:i32,n:i32,y:i32,m:i32):void{const a=this.a,t=a.slice(x,x+n);let d=x,p:i32=0,q=y,g=this.gallop;a[d++]=a[q++];m--;
  while(n>1&&m>0){let wa:i32=0,wb:i32=0;while(n>1&&m>0){if(this.compare(a[q],t[p])<0){a[d++]=a[q++];m--;wb++;wa=0;if(wb>=g)break;}else{a[d++]=t[p++];n--;wa++;wb=0;if(wa>=g)break;}}if(n<=1||m==0)break;g++;let first=true;
   while(n>1&&m>0&&(first||wa>=7||wb>=7)){first=false;g=max(1,g-1);this.gallop=g;wa=this.right(t,a[q],p,n,0);this.copy(t,p,a,d,wa);d+=wa;p+=wa;n-=wa;if(n<=1)break;a[d++]=a[q++];if(--m==0)break;wb=this.left(a,t[p],q,m,0);this.copy(a,q,a,d,wb);d+=wb;q+=wb;m-=wb;if(m==0)break;a[d++]=t[p++];n--;}
   if(n>1&&m>0){g++;this.gallop=g;}
  }if(n==1){this.copy(a,q,a,d,m);a[d+m]=t[p];}else if(n>0)this.copy(t,p,a,d,n);
 }
 high(x:i32,n:i32,y:i32,m:i32):void{const a=this.a,t=a.slice(y,y+m);let d=y+m-1,p=x+n-1,q=m-1,g=this.gallop;a[d--]=a[p--];n--;
  while(n>0&&m>1){let wa:i32=0,wb:i32=0;while(n>0&&m>1){if(this.compare(t[q],a[p])<0){a[d--]=a[p--];n--;wa++;wb=0;if(wa>=g)break;}else{a[d--]=t[q--];m--;wb++;wa=0;if(wb>=g)break;}}if(n==0||m<=1)break;g++;let first=true;
   while(n>0&&m>1&&(first||wa>=7||wb>=7)){first=false;g=max(1,g-1);this.gallop=g;wa=n-this.right(a,t[q],x,n,n-1);d-=wa;p-=wa;this.copy(a,p+1,a,d+1,wa);n-=wa;if(n==0)break;a[d--]=t[q--];if(--m==1)break;wb=m-this.left(t,a[p],0,m,m-1);d-=wb;q-=wb;this.copy(t,q+1,a,d+1,wb);m-=wb;if(m<=1)break;a[d--]=a[p--];n--;}
   if(n>0&&m>1){g++;this.gallop=g;}
  }if(m==1){d-=n;p-=n;this.copy(a,p+1,a,d+1,n);a[d]=t[q];}else if(m>0)this.copy(t,0,a,d-m+1,m);
 }
}
