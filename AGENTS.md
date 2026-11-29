# HYA Gallery implementation constraints

- Production effects must use Haiyue geometry, vector paths, animation tracks, particles, or a source-neutral procedural runtime supported by HYA.
- Do not implement motion with spritesheets, frame atlases, image sequences, animated images, or per-frame raster snapshots.
- Do not disguise raster frame baking as thousands of per-frame pixel rectangles or as an effect-id callback into pixelfx.
- Static artwork and noise textures are allowed when they are inputs to a real runtime effect, not pre-rendered animation frames.
- Reference renders are allowed only for comparisons and thumbnails; never include their animated frames in production HYA or the production ZIP.
- Preserve the original fine details. Missing Engine/HYA capabilities must be explicit migration gaps; do not silently replace them with coarse approximations.
- The 46 former atlas implementations are references pending native migration. Keep them out of the active material catalog and production exports until individually reimplemented and accepted.
- Use public sibling Engine/UI package exports. Do not modify their private source through Gallery imports.
