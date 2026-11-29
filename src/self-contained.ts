import {hyaResourceSha256,normalizeHyaResourceIntegrity,type AnimationDocument} from '@haiyue/animation-spec';
import {inspectEmbeddedMedia,MEDIA_LIMITS} from './media.ts';
/** Imported files never initiate network requests for media. */
export function validateEmbeddedResources(doc:Pick<AnimationDocument,'resources'>):void {
 let pixels=0,bytes=0;
 for(const resource of doc.resources??[]){
  if(!['image','audio'].includes(resource.type)||!resource.uri.startsWith('data:'))throw Error('当前预览只接受自包含 HYA；外部资源需要资源宿主');
  const info=inspectEmbeddedMedia(resource.uri);bytes+=info.bytes.length;pixels+=(info.width??0)*(info.height??0);
  if(resource.type!==info.kind||resource.mimeType&&resource.mimeType.toLowerCase()!==info.mediaType)throw Error('内嵌资源类型不匹配');
  if(resource.type==='image'&&(resource.width!==info.width||resource.height!==info.height))throw Error('内嵌图片尺寸不匹配');
  if(resource.integrity&&normalizeHyaResourceIntegrity(resource.integrity).digest!==hyaResourceSha256(info.bytes))throw Error('内嵌资源 SHA-256 不匹配');
  if(bytes>MEDIA_LIMITS.maxTotalBytes||pixels>MEDIA_LIMITS.maxPixels)throw Error('内嵌资源总预算超限');
 }
}
