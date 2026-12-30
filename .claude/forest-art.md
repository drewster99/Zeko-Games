# Forest art direction

Preserve play rules, saves, custom artwork, and keyboard controls. Use the existing canvas layers and a local set of photographic textures. Set the menu in a sunlit woodland, keep the original credits and instructions accessible, and let the playfield fit the viewport. Anchor the forest to the camera, shade it behind the action, and add drifting pollen. Align moss and boots to collision surfaces. Reuse the same artwork for editor placement, wardrobe previews and play.

## Validation

- Check desktop and smaller menu layouts, controls, and credits in a browser.
- Check actual game rendering, input, camera motion, two players, duel, pause, shop, both editors, and user artwork. Watch for script errors and missing images.
- Exercise the enemy and boss variants, collectibles, goals, and different platform widths. Check transparency and ground alignment in screenshots.
- Check the local server response and repository diff.

## Artwork

Built-in image generation prompts, with local WebP delivery paths.

### forest/title.webp

Landscape 3:2 full bleed cinematic photoreal macro photograph, key art without lettering. In the RIGHT THIRD at 74% across, a lovable brave tiny anthropomorphic REAL fresh green bean pod standing tall with two small brown lace up hiking boots and a weathered cognac leather backpack with straps, miniature golden mustard scarf, two shiny black bead eyes with glints, tiny happy smile, little curling green stem. Simple slender vertical oblong green bean with no separate head, real green skin with a seam, little bumps, tiny dew drops. His full body from tip to boots spans  sixty percent of image height. In three-quarter view, gazing up towards the left. He stands on the very edge of a lush moss-covered fallen log at lower right, small clover leaves and tiny orange capped mushrooms near boots. Towering lush woodland with glowing beams of warm morning sunshine from upper right through canopy behind him, backlit golden motes, magical real world tilt shift, cinematic dark teal shadows, luxurious deep greens. LEFT HALF very dark out of focus green forest negative space. Feature film level visual effects, physically accurate, needle sharp subject and creamy bokeh, no text or lettering, no border.

### forest/woods.webp

Wide landscape panoramic 2:1 real macro nature photography from the point of view of a tiny insect in an ancient redwood forest. Wide view across a deep hollow with a little winding shimmering brook far below at bottom, lush green velvet moss and ferns, colossal redwood trunks and twisting roots framing the edges, layered canopy of tiny translucent bright green leaves overhead. Majestic golden diagonal shafts of morning sunlight streaming from upper left illuminating cool turquoise mist in the center, forest stretching away into atmospheric perspective, tiny floating golden dust, deep teal green shadows. Immersive, cinematic, magical light, detailed National Geographic photograph, tasteful subtle depth of field. No creatures, no people, no paths or structures, no lettering, no graphics, no giant foreground objects.

### forest/creatures.webp

A square game sprite atlas with transparent background. EXACTLY 4 columns by 4 rows, 16 separate isolated objects in a rigid uniform square grid. Each object is centered in its own square cell with clear empty margins, full body, no cropping, no shadows on ground, no labels, no text except on can, NO visible grid. Hyper realistic macro photography quality, luminous rim lighting from upper left, rich vibrant colors, detailed textures, dark glossy eyes. All insects seen in profile facing RIGHT. Top row from left: a scarlet red ladybug, a bright orange tiger beetle, a bulky dark steel blue rhinoceros beetle, a flying purple wasp with open wings. Second row: a bright lime green grasshopper, a crimson bombardier beetle with raised abdomen, a cute fluffy golden bumblebee, a realistic upright silver tin can with vintage green label reading GREEN BEANS. Third row: a furious squat mushroom monster wearing a puffy white chef hat and holding a cleaver, a glowing lava fire beetle, an icy blue frost spider with icicles, a huge black and yellow queen hornet with spread wings. Bottom row: an electric blue glowing scorpion, a sinister dark purple hairy tarantula with red eyes, an enormous terrifying red and gold horned stag beetle king wearing a crown, a shiny gold coin with a leaf embossed on it. Keep strict 4x4 grid and isolate each on transparent background.

### forest/log.webp

Ultra wide 3:1 landscape. Transparent background, isolated side view of ONE very long thin straight mossy tree branch for a side scrolling platform game. Entire object visible with space on all sides. Strict orthographic side profile, level horizontal, a single slim long fallen log, length ten times its thickness. Cut ends. Top perfectly horizontal and flat covered with bright lime green plush moss, tiny sparkling droplets of dew and very small clover sprouts, little golden mushrooms, a few delicate dangling roots. Dark rugged deeply grooved brown bark underneath. Macro nature photography, lit by sunlight from above left, natural realistic shadows, sharp intricate texture. No ground, no scenery, no animals, no background, no text.

## Designer layout

Keep drawing tools in one row and all swatches and the custom color input in another. Size the toolbar relative to the canvas. Verify the header clears the first grid row at desktop and narrow widths. In an isolated profile select a swatch, paint the corners, drag down the full height, and undo. Check that the shop reserves room for text and clicks on dialog copy leave the menu open.

## Final review

Check isolated player designs through reload, save and resume for standard, mini-game, and boss levels, and browser lighting failures. Ensure the status panel matches the current level on entry and retry. Simulate failed compilation and linking, then verify the game loop still runs with readable static lighting. Confirm that the share preview represents the actual title screen. Rerun designer and scene checks after corrections.
