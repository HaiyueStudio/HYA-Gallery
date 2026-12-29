import {HaiyueEngine,Camera2D,Entity,Transform2D,type Scene} from '@haiyue/engine';
import {Animation2DComponent,Animation2DSystem,Animation2DRenderSystem,AnimationAudioResources} from '@haiyue/extensions/animation';
import {parseHya as parseAnimation} from './hya-format.ts';
import {assertNativeAnimation} from './native-policy.ts';
import {validateEmbeddedResources} from './self-contained.ts';
export class HyaPreview {
  engine:HaiyueEngine;camera:Camera2D;scene:Scene|null=null;player:Animation2DComponent|null=null;
  private entity:Entity|null=null;private transform:Transform2D|null=null;private disposed=false;
  private soundRevision=0;
  private binary:ArrayBuffer|null=null;private subject:ArrayBuffer|null=null;private subjectEntity:Entity|null=null;
  subjectPlayer:Animation2DComponent|null=null;
  private pixelSize:[number,number]|null=null;private fullScene=false;private canvas:HTMLCanvasElement;private observer:ResizeObserver;
  readonly audio=new AnimationAudioResources({onError:message=>this.onError(message)});
  async setSound(enabled:boolean):Promise<void>{const request=++this.soundRevision;if(enabled)await this.audio.unlock();if(request!==this.soundRevision||this.disposed)return;this.audio.volume=enabled?1:0;}
  errors:string[]=[];repeat=true;speed=1;scale=1;flip=false;
  onFrame:(time:number,duration:number,playing:boolean)=>void=()=>{};
  onError:(message:string)=>void=()=>{};
  constructor(canvas:HTMLCanvasElement){
    this.audio.volume=0;this.canvas=canvas;this.observer=new ResizeObserver(()=>this.layout());this.observer.observe(canvas.parentElement!);
    this.engine=new HaiyueEngine({canvas,clearColor:{r:0,g:0,b:0,a:0},alphaMode:'premultiplied',msaaSamples:1,devicePixelRatio:1,timestampQuery:false});
    this.camera=new Camera2D({width:320,height:180,designWidth:320,designHeight:180,viewportMode:'fit'});
  }
  async init():Promise<void>{
    await this.engine.init();if(this.disposed){this.engine.destroy();return;}
    this.engine.device.addEventListener('uncapturederror',e=>{this.errors.push(e.error.message);this.onError(e.error.message);});
    const cameraEntity=new Entity('Preview camera').addComponent(this.camera);
    const scene=this.engine.createScene({name:'HYA Gallery',camera:{type:'2d',entity:cameraEntity},render2D:false,render3D:false,gui:false,view:{clearColor:{r:0,g:0,b:0,a:0}}});
    scene.addSystem(new Animation2DSystem({priority:-10,assetManager:this.engine.assetManager!,audioResources:this.audio}),false);
    scene.addSystem(new Animation2DRenderSystem(this.engine,cameraEntity,{loadOp:'clear'}));this.scene=scene;
    this.engine.on('resize',()=>this.camera.resize(this.engine.displayWidth,this.engine.displayHeight));
    this.engine.on('after-update',()=>{if(this.player){for(const player of [this.player,this.subjectPlayer])if(player?.runtimeStats.failedResourceCount)this.onError(player.runtimeStats.proceduralError??'HYA 内嵌资源加载失败');this.onFrame(this.player.currentTime,this.player.animation.duration,this.player.playing);}});
    this.engine.on('recovery-failed',event=>this.onError(event.detail.error.message));
    this.engine.switchScene(scene);this.engine.run();
  }
  load(binary:ArrayBuffer,autoplay=true):void {
    if(!this.scene)throw new Error('WebGPU 预览尚未初始化');const parsed=parseAnimation(binary);
    assertNativeAnimation(parsed);validateEmbeddedResources(parsed);
    this.binary=binary;this.subjectEntity?.destroy();this.subjectEntity=null;this.subjectPlayer=null;
    if(this.subject){const doc=parseAnimation(this.subject),origin=(parsed.extensions['org.haiyue.gallery-authoring@1'] as {origin?:number[]}|undefined)?.origin??[parsed.canvas.width/2,parsed.canvas.height/2],subjectOrigin=(doc.extensions['org.haiyue.gallery-authoring@1'] as {origin?:number[]}|undefined)?.origin??[doc.canvas.width/2,doc.canvas.height/2];
      this.subjectPlayer=new Animation2DComponent(doc,{autoplay,loop:true,speed:this.speed});
      this.subjectEntity=new Entity('Independent preview subject').addComponent(new Transform2D({x:origin[0]-parsed.canvas.width/2-subjectOrigin[0]+doc.canvas.width/2,y:-(origin[1]-parsed.canvas.height/2-subjectOrigin[1]+doc.canvas.height/2)})).addComponent(this.subjectPlayer);this.scene.add(this.subjectEntity);
    }
    const next=new Entity('HYA resource').addComponent(new Transform2D());
    const player=new Animation2DComponent(parsed,{autoplay,loop:this.repeat,speed:this.speed});next.addComponent(player);
    const old=this.entity;this.scene.add(next);this.entity=next;this.player=player;this.transform=next.getComponent(Transform2D)!;old?.destroy();
    const meta=parsed.extensions['org.haiyue.gallery-authoring@1'] as {source?:{pixelArt?:boolean}}|undefined;
    this.engine.msaaSamples=meta?.source?.pixelArt?1:4;
    this.pixelSize=meta?.source?.pixelArt?[parsed.canvas.width,parsed.canvas.height]:null;
    // Full-screen pixel scenes use the same edge-to-edge 16:9 presentation as the source gallery.
    this.fullScene=!!this.pixelSize&&parsed.canvas.width>=320&&Math.abs(parsed.canvas.width/parsed.canvas.height-16/9)<.05;
    this.canvas.parentElement!.dataset.fullScene=String(this.fullScene);
    this.camera.setViewportFit({designWidth:parsed.canvas.width,designHeight:parsed.canvas.height,viewportMode:'fit'});this.layout();this.camera.resize(this.engine.displayWidth,this.engine.displayHeight);this.setTransform();
  }
  /** A separate HYA entity aligned by authored origins; never merged into the skill resource. */
  setSubject(binary:ArrayBuffer|null):void{if(binary===this.subject)return;if(binary){const doc=parseAnimation(binary);assertNativeAnimation(doc);validateEmbeddedResources(doc);}this.subject=binary;if(this.binary){const time=this.player?.currentTime??0,playing=this.player?.playing??false;this.load(this.binary,playing);this.player?.seek(time);this.subjectPlayer?.seek(time%this.subjectPlayer.animation.duration);if(!playing){this.player?.pause();this.subjectPlayer?.pause();}}}
  private layout():void {
    const c=this.canvas;if(!this.pixelSize){c.style.cssText='image-rendering:auto';this.engine.devicePixelRatio=Math.max(1,Math.min(2,1440/Math.max(1,c.clientWidth),960/Math.max(1,c.clientHeight)));return;}
    const [w,h]=this.pixelSize,parent=c.parentElement!,box=parent.getBoundingClientRect();
    const width=this.fullScene?box.width-(parent.offsetWidth-parent.clientWidth):parent.clientWidth,height=this.fullScene?box.height-(parent.offsetHeight-parent.clientHeight):parent.clientHeight;
    const fit=Math.min(width/w,height/h);if(fit<=0)return;
    const k=(this.fullScene?fit:Math.max(.25,fit>=1?Math.floor(fit):fit))*this.scale;
    // Render one GPU sample per source pixel, enlarge the finished canvas with nearest CSS sampling.
    c.style.cssText=`inset:auto;left:50%;top:50%;transform:translate(-50%,-50%);width:${w*k}px;height:${h*k}px`;
    // CSS rounds fractional dimensions; derive DPR from the resulting box so neither axis loses a source pixel.
    const rendered=c.getBoundingClientRect();
    this.engine.devicePixelRatio=Math.max(w/rendered.width,h/rendered.height)*(1+1e-8);
  }
  setTransform():void {if(this.transform){const scale=this.pixelSize?1:this.scale;this.transform.scaleX=scale*(this.flip?-1:1);this.transform.scaleY=scale;if(this.subjectEntity&&this.player&&this.subjectPlayer){const t=this.subjectEntity.getComponent(Transform2D)!,a=this.player.animation,b=this.subjectPlayer.animation,origin=(a.extensions['org.haiyue.gallery-authoring@1'] as {origin:number[]})?.origin??[a.canvas.width/2,a.canvas.height/2],so=(b.extensions['org.haiyue.gallery-authoring@1'] as {origin:number[]})?.origin??[b.canvas.width/2,b.canvas.height/2];t.x=(origin[0]-a.canvas.width/2-so[0]+b.canvas.width/2)*scale*(this.flip?-1:1);t.y=-(origin[1]-a.canvas.height/2-so[1]+b.canvas.height/2)*scale;t.scaleX=this.transform.scaleX;t.scaleY=scale;}this.layout();}}
  originPosition():[number,number]|null {
    if(!this.player)return null;const doc=this.player.animation,meta=doc.extensions['org.haiyue.gallery-authoring@1'] as {origin?:number[]}|undefined;
    const [w,h]=[doc.canvas.width,doc.canvas.height],origin=meta?.origin;
    if(!origin||origin.length!==2||!origin.every(Number.isFinite))return null;
    const c=this.canvas.getBoundingClientRect(),parent=this.canvas.parentElement!.getBoundingClientRect(),k=Math.min(c.width/w,c.height/h)*(this.pixelSize?1:this.scale);
    return [c.left+c.width/2-parent.left+(origin[0]-w/2)*k*(this.flip?-1:1),c.top+c.height/2-parent.top+(origin[1]-h/2)*k];
  }
  playPause():void {if(this.player?.playing){this.player.pause();this.subjectPlayer?.pause();}else{this.player?.play();this.subjectPlayer?.play();}}
  seek(t:number):void {this.player?.pause().seek(t);if(this.subjectPlayer)this.subjectPlayer.pause().seek(t%this.subjectPlayer.animation.duration);}
  restart():void {this.player?.seek(0).play();this.subjectPlayer?.seek(0).play();}
  dispose():void {if(this.disposed)return;this.disposed=true;this.observer.disconnect();this.subjectEntity?.destroy();this.subjectPlayer=null;this.entity?.destroy();this.player=null;this.engine.destroy();this.audio.dispose();}
}
