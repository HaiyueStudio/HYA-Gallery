import type {AnimationDocument,ParsedAnimation,AnimationSprite2DComponent} from '@haiyue/animation-spec';
/** Production policy: static artwork is allowed, pre-rendered image animation is not. */
export function assertNativeAnimation(document:AnimationDocument|ParsedAnimation):void {
  const meta=document.extensions?.['org.haiyue.gallery-authoring@1'] as {representation?:string;fidelity?:string;source?:{frames?:number}}|undefined;
  if(meta?.representation==='embedded-atlas'||['upstream-frames','upstream-refined','upstream-adapted'].includes(meta?.fidelity??''))throw Error('逐帧图集版已停止交付，需重新实现为原生 HYA');
  for(const node of document.nodes)for(const component of node.components??[]){
    const sprite=component as AnimationSprite2DComponent;
    if(component.type==='sprite2d'&&sprite.uvRectTrack&&sprite.uvRectTrack.times.length>1)throw Error('禁止通过 spritesheet 或图片帧序列实现动效');
  }
}
