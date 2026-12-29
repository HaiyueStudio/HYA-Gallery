// Keep the Node packer independent of the browser's custom elements.
export {
  ANIMATION_PROCEDURAL_RASTER_EXTENSION_ID, ANIMATION_VECTOR_SHAPE_EXTENSION_ID,
  ANIMATION_SHADER_EFFECT_EXTENSION_ID, createAnimationShaderParseOptions,
  encodeAnimationBinary, parseAnimation, encodeHyaResourcePack, decodeHyaResourcePack,
  isHyaResourcePack, encodeHyaDataUri, decodeHyaDataUri, hyaResourceSha256,
  normalizeHyaResourceIntegrity,
} from '@haiyue/animation-spec';
