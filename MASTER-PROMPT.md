https://github.com/imvengence17/Custom-404-page-Ocean.git# ASTRAL — Infinite Interactive Space Experience

## 01. Project Overview

Create a premium, cinematic, fully interactive website called **ASTRAL**, an immersive journey through infinite outer space.

The experience should feel like the visitor is physically traveling through a three-dimensional cosmic environment, surrounded by stars, animated nebulae, distant planets, cosmic dust and occasional shooting stars.

This is not a traditional landing page with a static background or a rotating spiral galaxy. It is an interactive spatial experience where the camera travels continuously through an infinite universe.

Combine creative development, immersive storytelling, generative graphics, motion typography and sophisticated microinteractions.

The final result should feel like an award-winning interactive website, with particular attention to art direction, motion design, responsiveness and performance.

If the original ASTRAL source code is attached, use it as the primary reference and preserve its existing functionality.

---

## 02. Technical Architecture

Build the experience using:

- HTML5
- CSS3
- Vanilla JavaScript
- Canvas 2D with three-dimensional perspective projection
- Web Audio API
- SVG icons and animated vector elements
- RequestAnimationFrame
- Procedural world generation
- Deterministic seeded randomization

Three.js and WebGL may be used if they provide a meaningful improvement, but they are not mandatory. The original implementation achieves its spatial effects through an optimized Canvas rendering engine.

Prioritize a lightweight implementation without unnecessary frameworks or dependencies.

The website must work on desktop, tablets and mobile devices, including Safari on iOS.

Keep the project modular, readable and easy to customize.

---

## 03. Art Direction

Create a sophisticated, dark, cinematic science-fiction aesthetic.

The visual direction should combine:

- Deep outer space
- Cinematic space exploration
- Scientific instrumentation
- Editorial typography
- Minimal futuristic interfaces
- Technical mission telemetry
- Subtle glass effects
- Premium motion design

Use a predominantly dark background, with deep blacks and subtle navy tones.

Introduce cosmic colors through the environment:

- Electric blue
- Deep violet
- Cyan
- Magenta
- Subtle warm orange
- Golden highlights
- Cool white starlight

Colors should feel rich and saturated without becoming excessively bright.

Avoid washed-out colors, gray-looking blacks, excessive bloom, exaggerated lighting and white overlays.

Apply a subtle dark cinematic vignette to preserve contrast and atmosphere.

The environment should remain visually interesting even when no text is visible.

---

## 04. Infinite Space Environment

Create an infinite three-dimensional field containing thousands of stars, animated nebula clouds and cosmic particles.

The viewer must feel positioned inside the universe rather than observing a galaxy from outside.

Do not create a circular spiral galaxy composition.

Distribute particles naturally throughout the entire three-dimensional volume, including foreground, middle ground and distant background.

Use deterministic procedural generation so that traveling backward revisits the same spatial regions.

For efficient world management, divide the universe internally into invisible spatial cells.

Suggested parameters based on the original implementation:

- Visible starfield depth: 2,800 world units
- Spatial cell size: 700 world units
- Planet spacing: approximately 2,100 world units
- Planet visibility horizon: approximately 5,200 world units

These cells must only be used for memory management.

Never expose visible rectangular boundaries, cubic formations, abrupt particle density changes or obvious repetition between regions.

Generate overlapping distributions and smooth depth transitions.

The universe must feel completely continuous.

---

## 05. Camera Movement and Infinite Navigation

The camera should travel through the environment along a smooth, slightly curved trajectory.

Desktop controls:

- Mouse wheel down: travel forward.
- Mouse wheel up: travel backward.
- Mouse movement: subtle camera orientation and parallax.

Mobile controls:

- Swipe upward: travel forward.
- Swipe downward: travel backward.
- Horizontal gestures: interact with particles without changing the camera's travel position.

Navigation must be infinite in both directions.

There must be no final section, hard reset, visible loop transition or sudden return to the beginning.

Use interpolation, damping and smooth acceleration to create natural camera movement.

When the visitor stops interacting, the camera should continue drifting forward automatically at a comfortable cinematic speed.

Keep idle navigation slightly noticeable without making the experience feel rushed.

Camera movement should remain independent of the interface.

---

## 06. Starfield System

Create thousands of stars with different:

- Sizes
- Colors
- Brightness levels
- Depth positions
- Twinkle phases
- Glow intensities

Use a combination of tiny sharp stars, soft glowing particles and occasional larger diffraction highlights.

Stars must twinkle independently and asynchronously.

Avoid making the entire starfield pulse at the same time.

Some stars should briefly produce subtle four-point diffraction flares before returning to their normal appearance.

Foreground stars should exhibit stronger parallax than distant stars.

When the camera accelerates, introduce subtle motion trails to enhance the sensation of traveling through space.

Keep these effects elegant and controlled.

---

## 07. Interactive Particle Repulsion

One of the most important features is the interactive starfield.

When the visitor moves the cursor across the screen, nearby stars must move away from the pointer.

Create a circular field of repulsion with:

- Smooth radial falloff
- Stronger displacement near the cursor
- Depth-sensitive interaction
- Elastic recovery
- Subtle brightness enhancement

Stars should not instantly jump to another position.

Use damped interpolation or spring-based movement so they are pushed away naturally and gradually return to their original positions.

The interaction radius should be relatively generous.

Suggested desktop parameters:

- Interaction radius: approximately 20% of the shortest viewport dimension
- Maximum repulsion strength: approximately 158 pixels

Suggested mobile parameters:

- Interaction radius: approximately 25% of the shortest viewport dimension
- Maximum repulsion strength: approximately 122 pixels

The cursor should primarily influence nearby stars rather than pulling distant starfield regions into the foreground.

Stars affected by the interaction should become temporarily brighter and occasionally display small diffraction flares.

The effect must continue to work seamlessly while traveling forward and backward.

---

## 08. Animated Nebulae

Create layered cosmic clouds and nebulae distributed throughout the environment.

Use organic, irregular forms resembling real astronomical imagery.

Include:

- Blue cosmic clouds
- Purple nebulae
- Cyan gas formations
- Subtle pink and warm-colored regions
- Cosmic dust

Nebulae must remain animated even when the camera is stationary.

Apply slow independent movement, subtle rotation, breathing, scaling and variations in intensity.

The clouds should feel like part of a volumetric spatial environment.

Use carefully controlled additive or screen blending.

Avoid excessive accumulation of white light, which makes the background appear washed out.

The different nebula regions should blend naturally into one another.

Do not display visible rectangular texture edges or repeated square clusters.

---

## 09. Shooting Stars

Introduce occasional animated shooting stars.

They should:

- Appear individually at irregular intervals.
- Travel diagonally through the environment.
- Have a small luminous head.
- Leave a tapered, fading trail.
- Disappear naturally after crossing the scene.

Use different directions, speeds, lengths and subtle color variations.

Avoid displaying static comets or constant meteor showers.

A shooting star should feel like a special event rather than a permanent visual element.

---

## 10. Realistic Planet System

Introduce occasional planets throughout the journey.

Planets must remain relatively rare so each encounter feels special.

Use realistic planetary surface texture maps based on actual Solar System imagery.

Include textures representing:

- Earth
- Jupiter
- Mars
- Mercury
- Venus
- Neptune
- Uranus
- Saturn without rings

Jupiter should display recognizable atmospheric bands, organic turbulence and storm formations.

Mars should display realistic red terrain, craters and geological formations.

Earth should feature continents, oceans and atmospheric details.

Each planet must have its own visual identity.

Do not simply recolor the same dark texture for every planet.

Use properly licensed equirectangular surface maps, preferably from verified NASA-related resources or Solar System Scope.

Reference:

https://www.solarsystemscope.com/textures/

Verify the license of each asset and retain the required attribution.

Download and optimize the maps locally whenever possible. Provide embedded fallback textures if external resources cannot be loaded.

Never claim that real planetary maps have loaded unless the files have actually been retrieved and decoded successfully.

---

## 11. Planet Placement and Perspective

Distribute planets across different areas of the environment.

Alternate between:

- Upper left
- Upper right
- Lower left
- Lower right
- Left side
- Right side

Introduce deterministic positional variation so the composition does not become repetitive.

Avoid displaying every planet in the same location.

Planets must already exist in the environment at a distance.

They should initially appear small and gradually increase in apparent size as the camera approaches.

Do not introduce planets using a simple opacity fade.

The appearance must result from perspective and spatial movement.

When navigating backward, planets should gradually become smaller again.

Allow planets to naturally travel beyond the viewport as the camera passes them.

Maintain a controlled maximum visible size.

---

## 12. Planet Rotation and Atmosphere

Planets must look like genuinely rotating three-dimensional spheres.

Do not rotate a flat circular image in screen space.

Use spherical UV projection or a lightweight textured sphere implementation.

The surface texture should move across the visible hemisphere, creating realistic axial rotation.

Introduce slightly different axial orientations and rotation speeds between planets.

Add atmospheric layers where appropriate.

The atmosphere and cloud layers should rotate independently from the planetary surface.

Use directional lighting, soft shadows and atmospheric rim lighting.

The light source should remain independent of the planet's rotation.

The planetary surface must remain visible and detailed, including on the darker side.

Avoid overly dark planets, uniform black textures and excessive glow.

Do not add rings, rapidly rotating dots, artificial orbital paths or decorative objects orbiting the planets.

---

## 13. Spatial Depth and Occlusion

Stars and planets must belong to the same spatial environment.

Do not render all stars permanently in front of the planets or all planets as a separate overlay.

Implement proper depth-aware compositing.

Stars positioned behind a planet must be hidden by its visible spherical surface.

Stars genuinely located closer to the camera may pass in front of the planet.

Account for particle displacement caused by cursor interaction when determining visibility.

Use depth comparisons, spherical surface calculations or a proper depth buffer, depending on the chosen renderer.

The result should feel physically integrated, with believable foreground and background relationships.

---

## 14. Desktop Interface

Create a fixed, full-screen interface above the animated environment.

The interface must remain independent of camera movement.

### Header

Place the ASTRAL logo in the upper-left corner.

Center the navigation menu horizontally.

Navigation items:

EXPERIENCE  
WORLDS  
TECHNOLOGY  
ABOUT

Use uppercase technical typography with approximately 14px sizing on large desktop screens.

Place a minimalist menu icon in the upper-right corner.

The menu icon should consist of four small rounded squares arranged in a 2 × 2 grid.

The navigation items and menu icon are decorative for this experience. They should not open unnecessary pages, panels or pop-ups.

### Footer

Place mission telemetry in the lower-left area.

Example:

01 / OUTER REACHES  
FLIGHT — +0128 AU

The numerical flight value should update continuously according to the camera position.

The sector label should change as the visitor travels.

Use the following sector names:

- OUTER REACHES
- THE NEBULAE
- DEEP SPACE
- BEYOND THE LIGHT

Center the scroll indicator horizontally.

Place the sound toggle in the lower-right corner.

Keep all elements visually balanced.

---

## 15. Animated ASTRAL Logo

Design a minimal four-point star symbol next to the ASTRAL wordmark.

The symbol should contain three independently animated layers:

1. A solid four-point star.
2. A second four-point star behind it, with lower opacity.
3. A thin circular orbital border composed of alternating lines and dots.

Rotate the two stars in opposite directions.

Rotate the orbital border at a third independent speed.

Suggested animation durations:

- Front star: 14 seconds
- Rear star: 21 seconds
- Orbital border: 36 seconds

Use continuous, linear and subtle rotation.

The logo should feel alive without becoming distracting.

Clicking the logo may reset the journey to its initial position.

---

## 16. Technical Interface Grid

Create a subtle technical framing system over the scene.

Include:

- A thin horizontal line below the header.
- A thin horizontal line above the footer.
- Two vertical lateral guide lines.
- A short vertical center line connected to the bottom scroll indicator.
- Small crosshair or T-shaped intersection marks.

Use approximately 1px strokes with low white opacity.

The intersection marks may be slightly brighter than the guide lines.

The grid should resemble a sophisticated scientific observation interface.

Avoid heavy borders or overly decorative HUD elements.

Keep the guide system fixed while the spatial environment moves behind it.

On large desktop screens, use narrow lateral gutters.

On smaller desktop screens, increase the gutter spacing slightly to prevent crowding.

Balance the spacing above and below the header elements.

Maintain sufficient horizontal padding between the footer controls and the lateral guide lines.

---

## 17. Social Media Controls

On desktop, position four circular social media icons vertically within the right lateral gutter.

The icons must sit between the right guide line and the outer edge of the viewport.

Include:

- Instagram
- TikTok
- Pinterest
- Facebook

Use clean SVG icons.

Make social URLs configurable.

Do not invent profile links.

If a social destination is unavailable, render that icon as a visual placeholder.

The buttons should use subtle glass styling:

- Circular shape
- Thin translucent border
- Very light white background
- Low-intensity background blur

Suggested values:

- Background: rgba(245, 248, 255, 0.027)
- Hover background: rgba(245, 248, 255, 0.055)
- Desktop backdrop blur: 4px
- Mobile backdrop blur: 3px

The stars behind the buttons should remain visible.

Avoid opaque white fills or excessively strong blur.

---

## 18. Proximity Border Highlight

Add a sophisticated proximity-sensitive border highlight to the circular controls.

When the pointer approaches a button, the nearest portion of its circular border should become illuminated.

The highlight must follow the cursor's angular position around the button.

The entire border should not illuminate uniformly.

The effect should begin before the pointer physically enters the button.

Use an SVG gradient, masked radial gradient or equivalent lightweight technique.

As the pointer moves away, the highlight should gradually disappear.

Apply this effect to:

- Social media buttons
- Sound toggle
- Mobile share control where appropriate

Preserve the transparency and glass appearance.

---

## 19. Magnetic Hover Interaction

Create a smooth magnetic effect for interactive interface elements.

When the cursor approaches an element, gently attract the element toward the cursor.

The displacement should respond to both horizontal and vertical pointer movement.

Use damping or spring interpolation.

When the cursor leaves the magnetic field, return the element naturally to its original position.

Apply the effect to:

- All top navigation items
- Four-square menu icon
- Social media icons
- Audio toggle

Keep the movement subtle and precise.

Do not cause layout shifts.

The magnetic interaction must work simultaneously with the border highlight and text scramble effects.

Disable magnetic movement for touch-only devices and respect reduced-motion preferences.

---

## 20. Navigation Text Scramble

Add a character-by-character text scramble animation to the top navigation.

Whenever the visitor hovers over a navigation item, temporarily transform its letters into random symbols.

Example symbol set:

! @ # $ % & * ? + / = [ ]

Then progressively reveal the original letters from left to right.

The animation should feel sequential and intentional.

Do not replace every character simultaneously at an excessively fast rate.

Use staggered activation and staggered resolution for individual characters.

Reserve the original width of each letter or navigation item to prevent layout movement.

The effect must restart on every new hover and always restore the original word.

Combine this effect with the magnetic interaction.

---

## 21. Custom Comet Cursor

Replace the default desktop cursor with a small luminous comet.

The cursor should contain:

- A small white luminous nucleus
- A subtle blue or cyan halo
- A short tapered trail
- Smooth curved movement
- Velocity-sensitive trail length

The comet trail should follow the actual direction of pointer movement.

When the pointer moves quickly, the trail may become slightly longer.

When the pointer stops, the trail should gradually disappear.

Keep the comet head visible at the exact pointer position.

Do not introduce excessive cursor delay.

The cursor must not intercept clicks or interfere with other interactions.

Keep the comet separate from the shooting stars in the universe.

Use a small local Canvas or an optimized particle trail rather than a full-screen rendering layer.

Disable the custom cursor on touch-only devices.

---

## 22. Scroll-Driven Storytelling

Create a narrative that unfolds as the visitor travels through space.

Do not build traditional stacked content sections.

Use a fixed narrative overlay controlled by the visitor's deliberate scroll or swipe progress.

The narrative should remain independent from the automatic idle camera movement.

Only one chapter should be visible at a time.

The first chapter should already be visible when the website opens.

Subsequent chapters should appear in different areas of the desktop viewport.

Leave comfortable periods without text between chapters.

The universe itself should remain the main visual attraction.

The narrative must work in both navigation directions and repeat continuously without an obvious reset.

---

## 23. Story Chapters

Use the following seven chapters, in this order.

### Chapter 01 — BEYOND THE KNOWN

Position: Middle-left.

Title:

BEYOND  
THE KNOWN

Microtext:

ASTRAL EXPLORATION  
OUTER REACHES / NAV ACTIVE  
NAV 01 / 00:02:12

### Chapter 02 — BORN FROM STARDUST

Position: Lower-right.

Title:

BORN FROM  
STARDUST

Microtext:

STELLAR ORIGINS  
COSMIC DUST / STAR FORMATION

### Chapter 03 — WORLDS UNSEEN

Position: Upper-left.

Title:

WORLDS  
UNSEEN

Microtext:

DISTANT WORLDS  
ORBITAL SCAN / DEEP FIELD  
ORBIT 07 / 18.42 AU

### Chapter 04 — ACROSS THE AGES

Position: Middle-right.

Title:

ACROSS  
THE AGES

Microtext:

ANCIENT LIGHT  
PHOTON FIELD / COSMIC HISTORY  
FIELD 082 / 436.8 NM

### Chapter 05 — A QUIET INFINITY

Position: Center.

Title:

A QUIET  
INFINITY

Microtext:

DEEP SPACE  
LOW SIGNAL / INFINITE RANGE  
SIGNAL 00:04:28 / 0.03 HZ

This chapter should remain visible significantly longer than the others.

Center the microtext directly below the title.

### Chapter 06 — THERE IS NO END

Position: Middle-left.

Title:

THERE IS  
NO END

Microtext:

UNKNOWN TERRITORY  
NAV ACTIVE / UNCHARTED SPACE

### Chapter 07 — FOLLOW THE LIGHT

Position: Lower-left.

Title:

FOLLOW  
THE LIGHT

Microtext:

BEYOND THE HORIZON  
TRAJECTORY / OPEN SPACE

All telemetry values are fictional, decorative interface information rather than actual scientific measurements.

---

## 24. Typography and Text Animation

Use Gear8 as the primary title typeface if a licensed copy is supplied.

Otherwise, use an appropriately licensed futuristic geometric display typeface with a similar visual character.

Use uppercase titles without punctuation.

Keep headlines large, expressive and editorial.

Suggested desktop title size:

Approximately 38px to 112px, responsive to the viewport.

Use a monospace technical typeface for:

- Navigation
- Microtexts
- Telemetry
- Numerical information
- Scroll indicators

The titles must appear through a staggered letter-by-letter animation.

Combine:

- Opacity
- Vertical displacement
- Subtle rotational movement
- Smooth easing
- Approximately 17ms character stagger

The animation should be relatively quick, refined and legible.

Avoid using only a basic fade-in.

The supporting microtexts should appear shortly after the headline.

Keep the microtexts compact, usually two or three lines.

Do not add circular marker icons next to the narrative microtexts.

Do not add chapter-number badges above the headlines.

Do not add a central arrow CTA button.

---

## 25. Lateral Mission Telemetry

On desktop, place two compact technical microtext groups within the left lateral gutter.

Rotate both groups vertically by 90 degrees.

Position one near the upper region and the other near the lower region.

Example upper group:

ASTRAL / DEEP FIELD  
SCAN 07 / 04:28

Example lower group:

TRAJECTORY / OPEN SPACE  
AZ 248.06 / EL 17.82

Use compact monospace typography, uppercase lettering and subtle opacity differences.

These elements should enhance the scientific character of the experience.

Keep them separate from the main narrative.

---

## 26. Animated Scroll Indicator

Center the text:

SCROLL TO WANDER

On mobile, display:

SWIPE TO WANDER

Integrate the indicator animation into the central vertical guide line.

Use two perfectly overlapping vertical lines:

- A translucent stationary base line.
- A bright white animated line.

Animate the white line downward over the translucent line.

Use scaling, opacity and smooth easing to create a repeating indication of movement.

Suggested animation duration: 1.65 seconds.

The two lines must occupy the exact same horizontal axis.

Do not add a moving circular dot, a separate indicator line or an arrow.

---

## 27. Cinematic Sound Design

Add an optional original cinematic ambient soundtrack inspired by the emotional atmosphere of space exploration films such as Interstellar.

The audio should feature:

- Deep atmospheric tones
- Organ-like sustained notes
- Slowly evolving chords
- Subtle rhythmic pulses
- Stereo spatial ambience
- Soft reverberation
- Smooth transitions

Do not reproduce copyrighted soundtrack melodies or recordings without permission.

Generate an original ambience using the Web Audio API, or use an appropriately licensed audio asset.

The sound must start muted.

Activate audio only after a deliberate user gesture.

Provide a circular sound toggle with clear muted and unmuted states.

Fade the audio in and out rather than abruptly starting or stopping it.

Reuse audio nodes efficiently.

Respect browser autoplay restrictions, especially on iOS.

---

## 28. Mobile Layout

Create a dedicated responsive composition for mobile devices.

Do not simply shrink the desktop interface.

### Mobile header

- ASTRAL logo in the upper-left corner.
- Four-square menu icon in the upper-right corner.
- Hide the desktop navigation items.
- Hide the desktop lateral social media buttons.

### Mobile footer

- Circular share icon in the lower-left corner.
- Animated scroll indicator in the center.
- Circular sound toggle in the lower-right corner.

The share icon should contain three connected circular nodes.

Keep it decorative, with no mandatory click action.

The share and sound controls should have identical dimensions and glass styling.

Place the animated flight telemetry above the bottom horizontal guide line, centered horizontally within the scene.

It must not share the footer row with the swipe indicator.

### Mobile telemetry

Remove both vertical lateral telemetry groups.

Reuse only the upper ASTRAL / DEEP FIELD group.

Display it horizontally in the upper-left area of the scene.

Provide approximately 18px of breathing room between this microtext and the left guide line.

Increase the inset of the lateral guide lines from the screen edges compared with the earlier narrow mobile gutters.

### Mobile narrative

All seven narrative chapters must be centered horizontally and vertically.

Do not alternate between left, right, upper and lower positions on mobile.

Each chapter should disappear before the next chapter appears.

Center all supporting microtexts below their respective headlines.

Ensure titles fit comfortably without clipping.

Support portrait orientation, landscape orientation and iPhone safe areas.

---

## 29. Mobile Touch Interaction

Implement touch interaction directly on the spatial canvas.

The repulsion field should follow the user's actual finger position.

Do not display a visible cursor or comet on touchscreens.

When the user touches and drags:

- Stars near the finger should disperse.
- Nearby stars should brighten.
- The interaction should follow the finger precisely.

Use gesture-axis detection.

After approximately 7px of movement, determine whether the gesture is predominantly horizontal or vertical.

Lock the gesture to the detected axis until the touch ends.

Vertical gestures should control camera travel and simultaneously affect nearby particles.

Horizontal gestures should disperse particles without changing camera travel or narrative progress.

Use smooth interpolation.

Handle pointer cancellation, lost pointer capture, touch release and browser focus changes correctly.

Prevent accidental page scrolling, browser overscroll and unwanted navigation gestures where possible.

Ensure the actual experience remains interactive rather than displaying only a static fallback image.

---

## 30. Performance Optimization

Performance is a primary requirement.

Maintain the visual quality while minimizing CPU, GPU and memory usage.

Use:

- Cached particle sprites
- Cached diffraction flares
- Cached spherical projection data
- Cached planetary texture maps
- Offscreen canvas buffers
- Deterministic procedural generation
- Visibility culling
- Depth-based culling
- Efficient spatial cell management
- Adaptive rendering resolution
- Device pixel ratio limits
- Throttled DOM updates
- Efficient animation loops

Avoid allocating unnecessary objects every frame.

Only render elements within the visible spatial region.

Remove distant world cells from memory when they are no longer needed.

Use compressed WebP or JPEG textures.

Use lower-resolution sphere buffers for distant planets and higher-resolution buffers as they approach.

Update planetary surface buffers independently from the main rendering loop.

Target a smooth 60 FPS experience on capable desktops and a stable approximately 30 FPS experience on mobile devices.

Use adaptive performance settings rather than removing entire visual effects.

Maintain the same creative direction across devices.

Pause or reduce unnecessary work when the document is hidden.

Respect prefers-reduced-motion.

---

## 31. Asset Management and Licensing

Keep all assets organized.

Whenever possible, make the project self-contained.

Embed optimized textures or provide them in a clearly organized local assets directory.

Avoid unreliable third-party hotlinks.

Include fallback assets and appropriate error handling.

Provide proper attribution for planetary textures and other externally sourced resources.

Do not redistribute commercial fonts without the required license.

If Gear8 is not licensed for redistribution, use a licensed replacement or instruct the project owner to supply their own font file.

Do not use copyrighted music recordings unless authorized.

---

## 32. Final Deliverables

Deliver a complete working implementation, not only a visual mockup or an explanation.

Provide:

1. A fully functional index.html.
2. All necessary CSS and JavaScript.
3. Optimized texture assets or embedded asset data.
4. Audio implementation.
5. Responsive desktop and mobile layouts.
6. Asset credits and licensing information.
7. A README with instructions.
8. A local development server configuration.
9. A downloadable ZIP containing the complete project.

Prefer a self-contained HTML version when practical.

Also include a simple local server launcher so the experience can be tested on an iPhone through Safari using the same Wi-Fi network as a desktop computer.

The website should be ready to open in a real browser.

---

## 33. Quality Assurance

Before completing the project, verify:

- Infinite forward and backward camera navigation.
- Seamless transitions between spatial regions.
- Absence of visible square particle boundaries.
- Cursor-driven particle dispersion and smooth recovery.
- Individual star twinkling.
- Animated nebulae.
- Occasional shooting stars.
- Planetary texture variety.
- Natural planetary rotation.
- Independent atmospheric rotation.
- Correct star and planet depth relationships.
- Natural planetary approach without fade-in.
- Absence of unwanted orbital dots and rings.
- Magnetic interface interactions.
- Proximity-sensitive border highlights.
- Sequential navigation text scramble.
- Comet cursor trail.
- Scroll-driven narrative transitions.
- Extended duration of A QUIET INFINITY.
- Audio playback and mute.
- Mobile gesture-axis detection.
- Centered mobile storytelling.
- Responsive alignment and safe-area handling.
- Stable rendering performance.
- No JavaScript console errors.

Test desktop and mobile viewport sizes.

Clearly distinguish browser emulation tests from tests performed on physical mobile devices.

---

## 34. Critical Visual Rules

Do not:

- Create a static background image as the primary experience.
- Create a circular spiral galaxy.
- Display visible procedural generation boundaries.
- Make the entire scene excessively bright.
- Apply a white overlay that washes out the environment.
- Use the same texture on every planet.
- Rotate planets like flat two-dimensional discs.
- Introduce planets through abrupt opacity fades.
- Add rapidly rotating dots around planets.
- Add planetary rings.
- Render every star in front of every planet.
- Overload the scene with text.
- Display all narrative chapters simultaneously.
- Use excessive glass blur.
- Introduce unnecessary menus or pop-ups.
- Add heavy dependencies without a clear performance benefit.
- Replace the real interactive mobile experience with a static image.

The final result must feel refined, cinematic, immersive, responsive and alive.

The visitor should feel as if they are traveling endlessly through a beautiful universe, where the environment responds naturally to every movement.

**ASTRAL — Beyond the known.**

Build the complete experience now.

SOURCE ATTRIBUTION — FELIPE H DESIGN
This project originates from ASTRAL by Felipe Henrique — Felipe H Design.
When generating or adapting the implementation, include this plain HTML comment near the top of index.html and equivalent comments in the main CSS and JavaScript files:

<!-- Original project: ASTRAL by Felipe Henrique — Felipe H Design.
Source: https://felipehdesign.com/labs/astral/
Portfolio: https://felipehdesign.com/ -->

Include the same credit and source URLs in the README. Keep the credit factual: distinguish the original project from the work of anyone adapting it. Do not overwrite the adapting site's author, canonical URL, title, structured data identity or social metadata with the original creator's identity. Do not add hidden links, keyword stuffing, tracking or new visible interface elements. A visible credit link is optional and may be added only if the person requests it. The recipient may remove this Felipe H Design attribution; it is not a condition of using this prompt. Preserve all independently applicable third-party license notices and asset credits.
