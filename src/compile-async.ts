import type {MediaAttachment} from './media.ts';
import {type Effect,type Parameters} from './catalog.ts';
import {compileEffect,restoreEditable,type Compiled} from './compiler/index.ts';
import type {ActorImage} from './compiler/actor.ts';
/** Native recipes finish synchronously; the UI's revision gate handles superseded requests. */
export function cancelCompilation():void {}
export async function compileInteractive(effect:Effect,parameters:Parameters,actor?:ActorImage,attachments?:readonly MediaAttachment[]):Promise<Compiled>{
  return compileEffect(effect,parameters,actor,attachments);
}
export async function restoreInteractive(bytes:ArrayBuffer):Promise<Compiled|null>{
  return restoreEditable(bytes);
}
