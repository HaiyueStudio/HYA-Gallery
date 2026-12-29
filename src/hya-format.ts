import {parseAnimation,encodeAnimationBinary,type AnimationSource,type AnimationDocument,type ParsedAnimation} from '@haiyue/animation-spec';
export const MAX_HYA_BYTES=32*1024*1024;
/** Bounded standalone resource containers; only the current resource container is accepted. */
export const HYA_PARSE_OPTIONS=Object.freeze({maxInputBytes:MAX_HYA_BYTES,maxMetadataBytes:MAX_HYA_BYTES});
export const parseHya=(source:AnimationSource)=>parseAnimation(source,HYA_PARSE_OPTIONS);
export function encodeHya(document:AnimationDocument|ParsedAnimation):ArrayBuffer {
  const binary=encodeAnimationBinary(document,HYA_PARSE_OPTIONS);if(binary.byteLength>MAX_HYA_BYTES)throw Error('HYA 文件超过 32 MB 预算');return binary;
}

// Allow a full library plus one edited, media-bearing effect. Individual entries keep the standalone limit.
export const MAX_PACK_BYTES=64*1024*1024;
export const HYA_PACK_OPTIONS=Object.freeze({...HYA_PARSE_OPTIONS,maxInputBytes:MAX_PACK_BYTES});
