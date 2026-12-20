// v0.0.0 — 0000-00-00
// Deck UI — neumorphic-ui · vanilla JS Web Components + CSS utility library
// Auto-included via <script src="lib.js"> — registers window.$lib and all <lib-*> custom elements

/*
 * ─────────────────────────────────────────────────────────────────────────────
 * CSS REFERENCE
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * All utilities are triggered via inline `style="--x: y"` custom properties,
 * NOT classes — e.g. <div style="--w: fill; --border-radius: 8px">. This is a raw
 * substring-matched attribute selector ([style*="--w:"]), so:
 *   - a space after the colon is tolerated ("--w: fill" and "--w:fill" both work)
 *   - combinable keywords go in ONE value, space-separated, any order:
 *     style="--text: ellipsis hover-accent", style="--table: modern no-borders"
 *     (don't repeat the property, "--text: a; --text: b": Vue's :style binding
 *     drops the duplicate). The keyword is matched anywhere in the style
 *     attribute, so avoid other inline values containing it on the same element
 *     (e.g. --text with "white-space: pre-wrap" also triggers --text: pre)
 *   - property NAMES that are prefixes of others (e.g. --w vs --w-something)
 *     can collide; check utils.scss/variables.scss before adding new ones
 *
 * A few things remain class/attribute-based because they're tied to real DOM
 * semantics rather than being generic style hooks: `.theme-dark`/`[theme-dark]`,
 * `[modal]`, `ul[flat]`, `img[contain]`, `[link]`, `[debug]`, `[markdown][parced]`, `[tooltip]`.
 *
 * THEME SETUP
 *   Switch an element (and its children) to dark mode via class, attribute, or style:
 *   <body class="theme-dark">   or   <div theme-dark>   or   <div style="--theme: dark">
 *   Force light back inside a dark page the same way:
 *   <div class="theme-light">   or   <div theme-light>   or   <div style="--theme: light">
 *   Give that element `background: Canvas` to actually show the switched theme's background.
 *
 * CSS CUSTOM PROPERTIES  (defined on :root and the light selectors, overridden inside .theme-dark/[theme-dark]/--theme:dark)
 *   --primary-hue          230   (blue; $lib.theme.hue() sets it on <html>, where the colours are worked out)
 *   --secondary-hue      primary - 40
 *   --theme-saturation   100
 *   --theme-lightness    50    the base the themes shift: --theme-l / --theme-step (HSL), --theme-ol / --theme-ostep (OKLCH)
 *   --font-family        system-ui, sans-serif
 *
 *   Colors (written once for both themes; -dark / -darker = more contrast: darker on light, lighter on dark):
 *     --primary-darker / --primary-dark / --primary (main accent) / --primary-light / --primary-lighter
 *     --secondary-dark / --secondary / --secondary-light   (the secondary hue, 80% saturation, --primary's lightness)
 *     Where relative colour syntax works (Chromium 119, Safari 18, Firefox 128) the lightness is OKLCH's perceived one, so
 *     every hue looks as light (contrast ~4.9–7.4:1 on light, ~5.4–8.7:1 on dark); older browsers get plain HSL.
 *     --red         #fd291a
 *     --pink        #fd1a79
 *     --orange      #ff7700
 *     --green       #12a059
 *     --blue-green  #0095a2
 *     --blue        #0082ed
 *     --white / --black
 *     Semi-transparent overlays (black in light theme / white in dark theme):
 *     --semi-lighter  .035 / .015
 *     --semi-light    .1   / .05
 *     --semi          .15  / .1
 *     --semi-dark     .3   / .3
 *     --semi-darker   .8   / .8
 *
 *   Grays (0–100, step 5):
 *     --gray-0  --gray-5  --gray-10 … --gray-100
 *     Light theme: --gray-0 = white, --gray-100 = black
 *     Dark theme:  reversed — --gray-0 = black, --gray-100 = white
 *
 *   Semantic tokens:
 *     --background-base   var(--gray-0) in light / var(--gray-10) in dark
 *     --text-base         var(--gray-90) / var(--gray-95) in dark
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * SPACING / SIZE  (all !important, all in variables.scss)
 * ─────────────────────────────────────────────────────────────────────────────
 *   style="--px: 1rem"        padding-inline
 *   style="--py: 1rem"        padding-block
 *   style="--pa: 1rem"        padding-inline + padding-block
 *   style="--pt: 1rem"        padding-block-start
 *   style="--pb: 1rem"        padding-block-end
 *   style="--pl: 1rem"        padding-inline-start
 *   style="--pr: 1rem"        padding-inline-end
 *   style="--mx/--my/--ma/--mt/--mb/--ml/--mr: 1rem"   margin, same shape as padding
 *
 *   style="--w: 200px"        width:100% + max-width:min(200px, 100%) — fills up to the given width
 *   style="--min-w / --max-w: …"
 *   style="--h: 200px"        height + max-height:100%
 *   style="--min-h / --max-h: …"
 *
 *   style="--w: max"          full viewport width, breaks out of container
 *   style="--w: fill"         width:100% / fill-available, min-width:0, display:block
 *   style="--w: fit"          width:max-content, min-width:fit-content
 *   style="--w: auto"         width: auto
 *   style="--h: max"          height:100% / 100svh, max-height:100%
 *   style="--h: fill"         height fill-available, min-height:0
 *   style="--h: fit"          height:max-content, min-height:fit-content
 *   style="--h: auto"         height: auto
 *
 *   style="--border-radius: 8px"      border-radius (all corners)
 *   style="--border-t-radius / --border-b-radius / --border-l-radius / --border-r-radius: 8px"
 *     radius on one side (two corners)
 *
 *   style="--border-color: red"       inset 1px box-shadow ring in the given color
 *   style="--border-l/-r/-t-/-b-color: red"   inset box-shadow ring on one edge only
 *   style="--border-width: 3px"       thickness for the --border-*-color rings (default 1px)
 *
 *   style="--sticky-top: 0"       position:sticky; top
 *   style="--sticky-bottom: 0"    position:sticky; bottom
 *
 *   style="--auto-grid: 200px"    display:grid; repeat(auto-fill, minmax(min(200px,100%),1fr))
 *   style="--auto-flex: 200px"    display:flex; wrap; children get flex:1 1 200px
 *   style="--fake-masonry: 200px" CSS columns (200px min width, or a count like 3); children don't split, 1rem gaps
 *
 *   style="--rotate: 90deg"       rotate + 0.3s ease transition
 *
 * All plain CSS layout (display:flex/grid, flex-direction, align-items,
 * justify-content, gap, cursor, font-style, text-transform, etc.) is now just
 * written as vanilla inline CSS — there is no shortcut property for these anymore.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * UTILITIES  (utils.scss)
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * TEXT
 *   style="--text: hover-accent"   color: var(--primary) on hover
 *   style="--text: middle"         text-align:center; vertical-align:middle; inset:0; margin:auto
 *   style="--text: secret"         masked with disc glyphs; reveals on hover
 *   style="--text: code"           white-space:pre-wrap; font-family:Courier New; children inherit the font and flow inline (for $lib.codeSnippet spans)
 *   style="--text: loading"        animated "..." dots appended via ::after
 *   style="--text: ellipsis"                    single-line truncation with "…"
 *   style="--text: ellipsis; --lines: 3"        multi-line clamp to N lines via -webkit-line-clamp
 *   (italic/uppercase/capitalize/underline/nowrap/font-weight/etc. are now plain CSS:
 *    font-style, text-transform, text-decoration, white-space, font-weight)
 *
 * ANIMATIONS
 *   style="--pulse: 1"                    pulsing box-shadow ring animation (4s, infinite), ring color via --pulse-color
 *                                         (default var(--semi-dark)), e.g. "--pulse: 1; --pulse-color: var(--red)"
 *   style="--pulse: hover-stop"           stops animation on hover
 *   style="--pulse: hover-start"          only animates on hover
 *   style="--pulse: click"                plays a single 0.4s pulse burst on every click (on release, CSS transition; takes over the element's box-shadow and transition)
 *   style="--pulse: once"                 one 0.8s "pop": scales up to 1.3 and back while a double ring expands out
 *                                         (ring color via --pulse-color, default var(--semi)). Plays when the
 *                                         style is applied — set/remove it (or re-add the element) to replay it
 *   style="--spin: 2s"                     rotates the element itself, infinite, duration required
 *                                         (no default) — e.g. --spin: 2s
 *   style="--spin: 2s reverse"            counter-clockwise (value is spliced into the animation shorthand)
 *   style="--spinner: 24px"               CSS-only ring spinner drawn via ::after, sized by the
 *                                         --spinner value; color follows --primary; speed via
 *                                         --speed (default: 1s). Independent from --spin — use
 *                                         on a dedicated empty element for a loading indicator.
 *                                         The element is an inline-grid that centers the ring,
 *                                         so give it a size (--w / --h) to center it in an area.
 *   style="--loader: 40px"                CSS-only three bouncing dots drawn via ::after; --loader is the
 *                                         width (height is half of it). Color follows --primary, speed via
 *                                         --speed (default: 1s). Same inline-grid centering as --spinner.
 *   style="--float: 1"                   gentle vertical float (4s infinite)
 *
 * SHAPES
 *   style="--square: 1"           aspect-ratio:1/1, min-width/min-height:0, border-radius:0
 *   style="--square: 99999999px"  same, but with a custom border-radius (e.g. a full circle)
 *
 * INTERACTION
 *   style="--noselect: 1"      user-select:none (all prefixes)
 *   style="--noscrollbar: 1"   hides scrollbar (all prefixes)
 *   style="--accent: 1"        subtle static dark overlay via ::before (5% opacity)
 *   style="--hover: accent"    semi-transparent overlay on hover/active (uses ::before)
 *   style="--hover: show"      parent — reveals descendants marked --hover:show-target on hover
 *     style="--hover: show-target"  hidden (display:none, 0 size) until ancestor is hovered
 *
 * ELECTRON WINDOW DRAG  (frameless windows only: frame:false / titleBarStyle:'hidden')
 *   style="--drag: 1"  | .drag | [drag]           app-region:drag (+ -webkit- prefix) + user-select:none —
 *                                                the element moves the window (e.g. a custom titlebar)
 *     descendant button, a, input, select, textarea, label, summary, [role=button], [tabindex],
 *     [contenteditable] auto-get no-drag so they stay clickable (zero specificity via :where)
 *   style="--drag: 0"  | .no-drag | [no-drag]     app-region:no-drag — opt a region back out (e.g. a custom
 *                                                clickable div inside a titlebar)
 *     the OS takes over mouse input in drag regions: no hover, click handlers or context menu there;
 *     keep it on a titlebar strip, not on body. --drag matches the inline style text, so write it
 *     exactly as --drag:1 / --drag: 1 (prefer the class/attribute forms)
 *
 * POSITIONING
 *   style="--center: 1"    inset-inline:0; margin:auto
 *   style="--right: 1"     display:table; margin-left:auto
 *   style="--middle: 1"    position:absolute; top/left:50%; translate:-50% -50% (parent auto-gets position:relative);
 *                         margin-right:-50% so an auto-width element can use the full parent width
 *   style="--bottom: 1"    position:absolute; bottom:0
 *
 * TOOLTIP  (attribute based, CSS only, uses anchor positioning)
 *   <button tooltip="Save changes">save</button>
 *   [tooltip="text"]       shows the attribute value in a ::after bubble on :hover / :focus-visible (0.2s delay)
 *     placement: below the trigger, left edges aligned; no room below → on top;
 *                no room to the right → right edges aligned (position-try-fallbacks flip-block / flip-inline)
 *     position:fixed, so it escapes overflow:hidden parents (but a transform/filter/contain ancestor
 *       becomes its containing block, and the flipping is then measured against that ancestor)
 *     touch screens (hover:none): hidden, since a tap leaves :hover stuck; keyboard :focus-visible still shows it
 *       style="--tooltip:touch" opts back in (e.g. an info icon: tap shows it, tap elsewhere hides it)
 *     wraps at 32ch; use &#10; in the attribute for line breaks (white-space:pre-line)
 *     uses the element's ::after — doesn't render on <input>/<textarea>/<select>/<img>, put it on a wrapper;
 *       on a/[link] it replaces the click overlay ::after
 *     button[tooltip]:hover fades only the background instead of opacity:0.7 (opacity would fade
 *       the tooltip too and trap it under later siblings) — avoid opacity < 1 on tooltip triggers
 *     no anchor positioning support → always below, left aligned (absolute; host gets position:relative
 *       at zero specificity)
 *     attr() content isn't reliably read by screen readers — add aria-label on icon-only triggers
 *
 * SEGMENTED
 *   style="--segmented: 6px"   a segmented control: the children side by side on a gray bar, edge to edge, a line
 *                              between them (CSS gap decorations, where supported); the one with its own background
 *                              (--background-color: the selected one) stands out. The value is the bar's corner radius;
 *                              the bar clips the children's corners, its border (an inward outline) runs over them
 *
 * BREADCRUMBS
 *   style="--breadcrumbs: 6px" child buttons as chevrons nesting into each other, the value is the chevron's depth (a
 *                              length); the first flat on the left, the last on the right, a single one plain. Needs
 *                              border-shape (Chromium 156+); elsewhere plain buttons side by side
 *
 * TABLE
 *   style="--table: 1"             styled table, 6px/8px cells, alternating rows, body rows highlight on hover
 *                                  (don't put --hover on <tr>: its ::before becomes an extra cell)
 *   style="--table: no-borders"    same table, no row backgrounds/borders
 *   style="--table: modern"        roomy 1rem cells + bold caption, rows inset 4px and rounded 10% tighter than the table
 *                                  (radius via --border-radius, default 8px; plain border-radius won't reach the rows); combinable in any order: "--table: modern no-borders"
 *   style="--table: resizable"     columns resizable by dragging any cell's bottom-right corner (except the last column);
 *                                  native grip visible on the first row only (other rows' grips invisible but draggable, Chromium);
 *                                  hovering a cell shows the column's edge line from that cell down;
 *                                  other columns give way down to their content width; combinable: "--table: modern resizable"
 *
 * MODAL / DIALOG
 *   [modal]  or  style="--modal: 1"   full-screen overlay, backdrop-filter blur
 *     direct child (`> *`) is auto-centered, max-width:700px, scrollable
 *     supports [open] and :popover-open with fade-in transition (@starting-style)
 *     scrollbar-gutter: stable both-edges (content doesn't shift when the scrollbar appears)
 *
 * SCROLLABLE
 *   style="--scrollable-content: 1"   direct children get overflow-y:auto, overflow-x:hidden; when the element itself scrolls (e.g. with --max-h),
 *                                     its edges fade while there's more that way (the bottom until the end, the top once scrolled)
 *
 * SORTABLE (drag to reorder; no setup: started from the lib's pointerdown listener on document, everything else only while dragging)
 *   <div sortable @sort="order = $event.detail.keys">       sortable="x" for a row (default: a column / list / lib-masonry)
 *       <div data-key="a">… <span drag-handle>✥</span></div>
 *   </div>
 *   [sortable]       its children are dragged by a [drag-handle] inside them (mouse, touch, pen; [drag-handle] gets cursor: grab, touch-action: none)
 *                    the child follows the pointer, raised and solid; a bar in the gap before / after the child under it (by its half)
 *                    shows where; within 60px of the scrolling area's edge it scrolls that way; Esc cancels
 *   "sort" event     on the container when it's let go: detail { keys (each child's data-key, else its index before), item, target, after }
 *                    it never moves the elements (Vue owns them): render them in the new order; a plain page: target[after ? "after" : "before"](item)
 *   [sortable-dragging] / [sortable-drop="before|after"]   set on the dragged child / the one under it, to style further
 *
 * MISC TOGGLES
 *   style="--hide-controls: 1"   hides number input spinner arrows
 *   style="--hide-empty: 1"      display:none !important when element is :empty (beats inline display)
 *   style="--disabled: 1"        pointer-events:none + opacity:0.5 (also applies to :disabled elements)
 *   style="--sr-only: 1"         screen-reader only (visually hidden, focusable)
 *   style="--ambient: 1"         a soft glow of --primary (top) and --secondary (bottom left) over the element's
 *                                background colour, for a less flat look; the value scales it (2 = twice as strong)
 *     --ambient-size: 26rem      the glows' size (default 45rem, made for a page): smaller for a small container (a
 *                                dialog, a popup), where the page-sized glow would only tint it evenly. Can come from CSS
 *   style="--debug: 1"    or attribute [debug]   outlines element + all descendants (1px dashed red)
 *
 * IMAGE  (global.scss — stayed attribute/class based, tied to <img>/<video>)
 *   img, video                 max-width:100%; object-fit:cover by default
 *   img[contain], img.contain  object-fit:contain
 *
 * BUTTON  (styled automatically, no attribute needed for the base style)
 *   button                    default: --background-color (gray-20), auto-contrasted text via
 *                             contrast-color(), 20px min-height, 0.3rem radius (--border-radius)
 *                             override background per-button: style="background-color: var(--primary)"
 *                             :hover → opacity:0.7 (with [tooltip]: background fades to 70% instead)
 *   style="--scale: 1.5"      scales min-height, min-width, font-size, padding, and border-radius
 *                             together (default: 1) — replaces the old size variants
 *   style="--outlined: var(--primary)"   transparent bg, text color + inset 1px box-shadow border
 *                             in the given color ([outlined] attr also works, but --outlined must be set)
 *   (there is no built-in primary/error/light variant anymore — set
 *    style="background-color: var(--primary)" etc. directly per button)
 *
 * LABEL  (floating label pattern — styled automatically)
 *   <label placeholder="Email">
 *     <input placeholder=" " required />
 *   </label>
 *   The placeholder attr on <label> becomes a floating label that rises when input is non-empty.
 *   A trailing element after the input (label's :last-child) is always visible by default.
 *   Opt in on that element: style="--idle:hidden" (hidden until input is non-empty) | style="--idle:dim" (grayscale + 50% opacity until non-empty)
 *
 * INPUT / SELECT / TEXTAREA  (styled automatically, no attribute needed for base style)
 *   Default: 40px min-height, box-shadow border, focus underline in --primary
 *   :hover                     2px --primary outline
 *   :required:user-valid       2px --green outline
 *   :required:user-invalid     2px --red outline
 *   style="--input-error: 1"  or  attribute [input-error]  or  class .input-error
 *                               forces the error (red) outline
 *   style="--flat: 1"  or  attribute [flat]  or  class .flat
 *                               no border/background/shadow, inherits parent
 *   style="--switch: 1"  or  attribute [switch]  or  class .switch
 *                               on input[type="checkbox"] — toggle-switch styling, uses --size (default 1rem)
 *   style="--arrow-left: 1"    on <select> — dropdown arrow on the left instead of right
 *   style="--auto-grow: 1"     on <textarea> — auto-expanding (field-sizing:content, 4rem–25svh)
 *   input[type="range"]        styled range slider automatically, uses --size (default 1rem)
 *   style="--range-double: 1"  wrapper div around two overlapping <input type="range"> for a dual-handle slider
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * GLOBAL ELEMENT STYLES  (applied automatically, no attribute needed)
 * ─────────────────────────────────────────────────────────────────────────────
 *   html { interpolate-size:allow-keywords }   — height/width transitions to/from auto, fit-content etc. just work
 *   ::before, ::after, * { box-sizing:border-box; font-family:var(--font-family); accent-color:var(--primary) }
 *   body { min-height:100svh; margin:0; padding:0 }
 *   ::selection { color:contrast-color(var(--primary)); background:var(--primary) }
 *   b, strong, inline font-weight: bold / bolder / 500–900  { font-family:Arial; line-height:1.1; letter-spacing:-0.02em }
 *     (other weights are untouched; descendants inherit the line-height)
 *   scrollbar-width:thin; scrollbar-color: transparent transparent; hover: var(--semi)
 *
 *   h1–h6  { margin:0; padding:0; font-weight:bold; font-family:Arial; line-height:1.1; letter-spacing:-0.02em }
 *   p      { margin:0; padding:0; line-height:1.4 }
 *   hr     { height:1px; background: linear-gradient(var(--semi)) }
 *   hr[gradient], hr[gradient][center], hr[gradient][end]   fade variants at the edges
 *   hr[wave], hr[wave][animated]   wavy svg hr, optionally animated
 *   a, b, i, span, strong, [link] { display:inline-block; color:inherit; text-decoration:none }
 *   ul[flat] { list-style:none; padding:0; margin:0 }   li > * { width:100% } (full-width rows, e.g. menu buttons)
 *   pre * { white-space:pre-wrap }
 *   code * { font-family:Courier New; white-space:pre-line }
 *   kbd { border-radius:3px; outline:1px solid var(--semi); font-size:0.7em }
 *
 *   Special attributes:
 *   [translate]         auto-translated via $lib.t() on DOMContentLoaded
 *   [markdown][parced]  content treated as markdown (# → h1-h6, **bold**, __underline__, _italic_); sets white-space:pre-wrap
 *   [ripple]            click triggers ripple effect (one page-wide click listener: works on elements added later too, e.g. by Vue)
 *   [particles]         click triggers dot particle effect (same); particles="square" for squares
 *   [v-cloak]           display:none (for PetiteVue)
 *   [popover]           border:none (native popover API elements)
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * CONFIGURATION  (pass via script data-attribute)
 * ─────────────────────────────────────────────────────────────────────────────
 *   <script src="lib.js" config='{"baseUrl":"https://api.example.com","locale":"en"}'></script>
 *
 *   config.css         false → skip injecting global CSS
 *   config.components  false → skip registering web components; or array of component names to register
 *   config.baseUrl     string → prepended to relative $lib.request() URLs
 *   config.locale      string → i18n locale key (falls back to "en")
 *   config.localesPath string → path to locales JSON (default: "/locales.json")
 *   config.iconsPath   string → path to local icons JSON for <lib-iconify> (default: "/icons.json")
 *                      Both resolve against the page URL like a link: "/x.json" from the site root,
 *                      "./x.json" next to the page, or a full URL. Use "./…" under file:// (Electron loadFile).
 *   config.cookies     string → default cookie options (URI or JSON encoded)
 *   config.authorization string → default Authorization header for all requests
 *   config.trackCursor true → track the mouse: config.cursorX/cursorY + --cursor-x/--cursor-y (px, viewport) on <html>, once per frame.
 *                      Off by default: a root var changing every frame recalcs the whole page's styles.
 *
 *   Live state (set by lib.js, reactive under Vue/PetiteVue):
 *     config.prefersDark / config.prefersReducedMotion   OS settings, also .client-prefers-dark / .client-prefers-reduced-motion on <html>
 *     config.isVisible     the tab is shown (visibilitychange), also .client-visible / .client-hidden
 *     config.isFocused     the window has the focus, also .client-focus / .client-blur
 *     config.isActive      false after 10 minutes without the focus, true again on focus (e.g. an "away" status), also .client-active / .client-inactive
 *
 *   URL query params (read on load, parsed into config.urlQuery):
 *     ?lang=de          locale, used when there's no `lang` cookie
 *     ?dark  ?dark=true ?dark=false   dark theme (overrides the cookie)
 *     ?hue=40           theme hue (overrides the cookie)
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * THEME
 * ─────────────────────────────────────────────────────────────────────────────
 *   $lib.theme.dark(true)   toggles .theme-dark on <html>, saves cookie, sets config.isDarkTheme
 *   $lib.theme.hue(40)      sets --primary-hue on <html>, saves cookie, sets config.primaryHue (default 210)
 *   $lib.theme.hue(40, false)  only sets --primary-hue (live preview while dragging a slider; save on change)
 *   On load: URL query → cookie → whatever <html> already has.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * VUE 3 INTEGRATION
 * ─────────────────────────────────────────────────────────────────────────────
 *   When Vue 3 is loaded before lib.js, Vue.createApp is patched so that
 *   every app automatically gets these globalProperties:
 *
 *     this.$lib    — the full $lib object (same as window.$lib)
 *     this.$t      — $lib.t() i18n function
 *
 *   In templates:    {{ $t('some.key') }}   {{ $lib.formatDate(date) }}
 *   Options API:     this.$lib.request(...)   this.$t('key', { n: 5 })
 *   Composition API: getCurrentInstance().proxy.$lib
 *
 *   $lib.config is wrapped in Vue.reactive() — changes to config.isMobile,
 *   config.innerWidth etc. are reactive and will trigger template re-renders.
 *
 *   PetiteVue: also supported — mounts on <body> with $lib.config as root scope.
 *   Both frameworks can coexist; each silently no-ops if not loaded.
 */

// ─────────────────────────────────────────────────────────────────────────────
// INTERFACES
// ─────────────────────────────────────────────────────────────────────────────

interface LibConfig {
    innerWidth: number;
    innerHeight: number;
    isMobile: boolean;
    isIframe: boolean;
    /** Parsed location.search; kept up to date by $lib.navigate() and Back / Forward */
    urlQuery: Record<string, string>;
    /**
     * Back / Forward for the page's own buttons (reactive under Vue):
     * `<button @click="$lib.config.navigation.back()" :disabled="!$lib.config.navigation.canGoBack">`.
     * Where the Navigation API exists (Chromium, Electron) the browser's own answer, also after a reload
     * (in a browser, canGoBack is also true when the visitor came from another site, like its Back button);
     * elsewhere counted from pushState / replaceState.
     */
    navigation: {
        canGoBack: boolean;
        canGoForward: boolean;
        back(): void;
        forward(): void;
    };
    isDarkTheme: boolean;
    primaryHue: number;
    css?: boolean;
    components?: boolean | string[];
    baseUrl?: string;
    locale?: string;
    localesPath?: string;
    iconsPath?: string;
    cookies?: string;
    authorization?: string;
    /** true → track the mouse (cursorX/cursorY + --cursor-x/--cursor-y on <html>) */
    trackCursor?: boolean;
    /** clientX, only with trackCursor */
    cursorX?: number;
    /** clientY, only with trackCursor */
    cursorY?: number;
    /** prefers-color-scheme: dark */
    prefersDark: boolean;
    /** prefers-reduced-motion: reduce */
    prefersReducedMotion: boolean;
    [key: string]: unknown;
}

interface LibRequestPayload {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    formData?: boolean;
    responseType?: "text" | "json" | "blob" | "arrayBuffer";
    mode?: RequestMode;
    headers?: Record<string, string>;
    /** the request survives the page closing (fetch keepalive, body max 64 KB), e.g. a "leaving" signal on pagehide */
    keepalive?: boolean;
    [key: string]: unknown;
}

interface LibRequestFn {
    (url: string, payload?: LibRequestPayload | string): Promise<{ data?: unknown; error?: unknown }>;
    onResponse(fn: (error: unknown, data: unknown) => void | Promise<void>): void;
}

/** What $lib.socket returns: a wrapper that reconnects by itself (not a WebSocket). */
interface LibSocket {
    /** the ws(s):// URL, payload keys as query params */
    readonly url: string;
    /** the current connection's WebSocket.readyState (CLOSED while waiting to reconnect) */
    readonly readyState: number;
    /** ms, the last ping's round trip (pinged on open, then every 30 s); null until a server answers one (npm-backend socket.js does) */
    readonly latency: number | null;
    /** Handlers run in order, for every connection (also after each reconnect). message gets the data JSON-parsed when it's JSON. */
    on(event: "open", fn: (event: Event) => void | Promise<void>): void;
    on(event: "close", fn: (event: CloseEvent) => void | Promise<void>): void;
    on(event: "error", fn: (event: Event) => void | Promise<void>): void;
    on(event: "message", fn: (data: any, event: MessageEvent) => void | Promise<void>): void;
    /** every pong: its round trip in ms (also in .latency) */
    on(event: "pong", fn: (ms: number) => void): void;
    /** Objects are JSON-stringified. false = not open right now (nothing is queued). */
    send(data: unknown): boolean;
    /** Closes it for good: no reconnect, and the next $lib.socket() with this URL opens a new one. */
    close(): void;
}

interface LibCookieOptions {
    value?: string | number | boolean | null;
    [option: string]: unknown;
}

/**
 * Proxy over document.cookie, same idea as serverState.
 *   cookies.lang / cookies["lang"]      → value, undefined if missing
 *   cookies.getAll                      → { name: value }
 *   cookies["theme=dark"]               → { theme: "dark" } search, "*" is a wildcard ("*=dark")
 *   cookies.lang = "en"                 → set / update
 *   cookies.lang = { value, ...opts }   → set with options (expires, path, ...)
 *   cookies.lang = null                 → delete; { value: null, path } expires a specific path
 *   delete cookies.lang                 → delete; delete cookies["*=dark"] bulk delete
 */
interface LibCookies {
    readonly getAll: Record<string, string>;
    [key: string]: any;
}

interface LibCryptoKeys {
    /** Share freely (e.g. send to the browser). Only encrypts. */
    publicKey: string;
    /** Keep secret (server). Decrypts what was encrypted with publicKey. */
    privateKey: string;
}

interface LibCryptoResult {
    /** Decrypted value: objects/arrays come back parsed, everything else as a string. */
    data?: unknown;
    /** "wrong_salt" / "wrong_key": wrong or missing salt/key, tampered or malformed hash. */
    error?: "wrong_salt" | "wrong_key";
}

interface LibCryptoDoOptions {
    /** Shared secret (trimmed). Both sides need the same salt. */
    salt?: string;
    /** Encrypt for the owner of the matching privateKey (from crypto.keys()). Takes precedence over salt. */
    publicKey?: string;
    /**
     * Always use ChaCha20 (2-part hash), even where AES is available, so pages on plain http can decrypt it too.
     * Use it when the server encrypts for http pages. In salt mode the key is then weaker (ChaCha20 stretch, not PBKDF2).
     */
    compat?: boolean;
}

interface LibCryptoUndoOptions {
    /** The salt used in do(). */
    salt?: string;
    /** The privateKey matching the publicKey used in do(). */
    privateKey?: string;
}

interface LibCrypto {
    /**
     * X25519 key pair. Same seed -> same keys on every platform (per-user keys without storage);
     * no seed -> random keys. The seed MUST contain a secret, e.g. SERVER_SECRET + ":" + userId.
     */
    keys(seed?: string | number): Promise<LibCryptoKeys>;
    /**
     * Encrypt any value with a salt (both sides share it) or a publicKey (only the privateKey decrypts).
     * Objects/arrays are JSON-stringified, everything else String()-ed. Any UTF-8 text.
     * Returns a URL-safe base64url hash, different on every call. Throws on an invalid publicKey.
     */
    do(str: unknown, options?: LibCryptoDoOptions): Promise<string>;
    /**
     * Decrypt with the same salt, or with the privateKey matching the publicKey. The cipher is read from the hash,
     * so hashes from http pages decrypt on https / Node too. Never throws.
     */
    undo(str: string, options?: LibCryptoUndoOptions): Promise<LibCryptoResult>;
}

interface LibTranslate {
    (key: string, params?: Record<string, string | number> | string | number): string;
    changeLocale(locale: string): void;
    /** current language code ($lib.config.locale) */
    readonly locale: string;
    /** languages in locales.json as { code: native name }, e.g. { en: "English", fr: "Français" } */
    readonly languages: Record<string, string>;
}

interface LibTheme {
    /** Truthy (except "false") → dark. Saves `darkTheme` cookie, sets config.isDarkTheme. */
    dark(state: boolean | string): true | undefined;
    /** Sets --primary-hue (default 210). Saves `primaryHue` cookie, sets config.primaryHue, unless `save` is false. */
    hue(val: number | string, save?: boolean): void;
}

interface ValidatePasswordResult {
    hint: { text: string; color: string };
    lower: boolean;
    upper: boolean;
    number: boolean;
    symbol: boolean;
    isValid: boolean;
    strength: number;
    securityFactor: number;
    currentLength: number;
    requiredLength: number;
}

interface DateRangeResult {
    rangeLength: number;
    today: number;
    currentDay: number | null;
    challengeStatus: "active" | "future" | "past";
}

interface LatLng {
    lat: number;
    lng: number;
}

interface LocationResult {
    geo?: GeolocationCoordinates;
    error?: GeolocationPositionError | string;
}

interface SocialLinkResult {
    key: string;
    icon: string;
    color: string;
    /** Pre-built <a>/<div> link element, ready to insert into the DOM (see createLink). */
    link: HTMLElement;
}

interface UrlMetadataResult {
    contentType: string;
    contentGroup: string;
    fileType: string;
    dataType: "html" | "dataSrc" | "plain" | "json";
    sizeKb: number;
    fileExtension: string | null;
    icon: string;
    dataFrom: "client" | "server";
    /** dataSrc (image, audio, video, pdf, ...): a blob: URL from the client, a base64 data: URL from the server, "" over 5 MB */
    body:
        | string
        | {
              title: string;
              description?: string;
              origin: string;
              url: string;
              favIcon?: string;
              coverImg?: string;
          };
}

interface UserAgentResult {
    browser?: "msie" | "opera" | "edge" | "chrome" | "firefox" | "safari";
    os?: "windows" | "linux" | "mac" | "android" | "iPhone" | "chromeOS" | "webOS";
    device?: "mobile" | "desktop";
    string?: string;
}

interface UploadOptions {
    maxSize?: number;
    base64?: boolean;
    multiple?: boolean;
    capture?: string;
    accept?: string;
}

interface UploadResult {
    data?: (File & { base64?: string })[];
    error?: { fileName: string; error: string }[] | unknown;
    cancel?: boolean;
}

interface VideoLinkResult {
    /** Generated <iframe> element embedding the video, ready to insert into the DOM. */
    iframe?: HTMLIFrameElement;
    /** Normalized/canonical URL of the video (not always the original input URL). */
    url?: string;
    /** Present instead of iframe/url when the link couldn't be parsed as a known video source. */
    error?: unknown;
}

interface FreeTranslateResult {
    translation: Record<string, string>;
    from: string;
}

interface TextToSpeachOptions {
    /** e.g. "en-US" or "en" (default: navigator.language) */
    lang?: string;
    /** 0.1 to 10 (default 1) */
    speed?: number;
    volume?: number;
    pitch?: number;
}

interface TextToSpeachResult {
    end?: SpeechSynthesisUtterance;
    /** callback only: each spoken word */
    boundary?: SpeechSynthesisEvent;
    spokenWord?: string;
    error?: SpeechSynthesisErrorEvent | "not_supported";
}

interface SpeachToTextOptions {
    /** e.g. "en-US" (default: navigator.language) */
    lang?: string;
    /** keep listening through pauses (default true) */
    continuous?: boolean;
    /** live partial text while speaking (default true) */
    interim?: boolean;
    /** ms without new words before it stops on its own (default 0: off) */
    silence?: number;
}

interface SpeachToTextResult {
    text?: string;
    /** callback only: live text while speaking */
    interim?: true;
    end?: true;
    /** the call that stopped a running recognition resolves this */
    stopped?: true;
    /** e.g. "not-allowed", "no-speech", "network", "not_supported" */
    error?: string;
}

interface ElementEffectOptions {
    event?: string;
    effect?: "ripple" | "dot" | "square" | string;
    particlesCount?: number;
    length?: number;
    size?: number;
    strength?: number;
    speed?: number;
    /** With an Event: the element that ripples (default: event.target, which can be a child like an icon). */
    target?: HTMLElement;
}

interface ScrollInElementOptions {
    /** "top" (default) or "bottom" — which edge of el to scroll into view. */
    direction?: "top" | "bottom";
    offset?: number;
    behavior?: ScrollBehavior;
}

interface IntersectionObserverOptions {
    el: Element | string;
    /** Optional root element/selector for the observer (default: viewport). */
    root?: Element | string | null;
    /** CSS length string used as rootMargin's top offset, e.g. "0px" (default) or "-50px". */
    offset?: string;
    threshold?: number;
}

interface ImgCompressOptions {
    size?: number;
    quality?: number;
    backgroundColor?: string;
    preserveAlpha?: boolean;
    time_stamp?: boolean;
    author?: string;
}

interface ToneOptions {
    /** Hz, played one after another (default [880]) */
    notes?: number[];
    /** seconds per note (default 0.15) */
    duration?: number;
    /** seconds between notes (default 0.06) */
    gap?: number;
    /** 0 to 1 (default 0.1, already clear) */
    volume?: number;
    /** default "sine" */
    wave?: OscillatorType;
    /** ms between repeats until stop(), 0 = once (default) */
    repeat?: number;
}

interface PushNotificationMsg {
    title?: string;
    body?: string;
    image?: string;
    icon?: string;
    badge?: string;
    /** true = $lib.tone("notification"), a $lib.tone preset name or options = generated sound, any other string = sound file URL */
    sound?: boolean | string | ToneOptions;
    /** sound files only (default 0.7) */
    soundVolume?: number;
    soundDelay?: number;
    /** called after window.focus() when the notification is clicked */
    onclick?: (evt: Event) => void;
}

interface PushNotificationsOptions {
    /** VAPID public key (base64url), needed for subscribe() */
    publicKey?: string;
    /** endpoint that receives POST { subscription } */
    url?: string;
    /** service worker path, served by the app (default "/sw.js") */
    sw?: string;
}

interface LibPushNotifications {
    config: PushNotificationsOptions;
    /** In-page notification (tab open). Falls back to the service worker. */
    send(msg: PushNotificationMsg): Promise<boolean>;
    /** Web push state: null = not supported (iframe, insecure origin, private window), true / false = subscribed. */
    state(): Promise<boolean | null>;
    /**
     * true = ask permission, subscribe and POST { subscription } to url; false = unsubscribe this browser
     * and POST { subscription, unsubscribe: true } to url; omitted = flip. prompt: false = only re-post an existing subscription, never ask.
     * Returns { data: subscribed after the call } or { error }.
     */
    toggleSubscription(on?: boolean, options?: { prompt?: boolean }): Promise<{ data?: boolean; error?: unknown }>;
}

type RtcState = "idle" | "calling" | "ringing" | "connecting" | "connected";
/** ended, declined, busy, noAnswer (my call wasn't answered), missed (a call to me), failed, noDevices, or the offer's send() error (e.g. "offline") */
type RtcEndReason = "ended" | "declined" | "busy" | "noAnswer" | "missed" | "failed" | "noDevices" | string;

interface RtcSignal {
    type: "offer" | "answer" | "hangup" | "busy";
    callId: string;
    /** full SDP (non-trickle ICE), on offer / answer */
    sdp?: string;
    /** on hangup */
    reason?: RtcEndReason;
}

interface RtcOptions {
    /** delivers a signal to the other side; an `{ error }` returned for the offer ends the call with that reason. Use keepalive requests so the pagehide hangup arrives. */
    send: (signal: RtcSignal) => unknown | Promise<{ data?: unknown; error?: unknown } | void>;
    /** default: Google STUN only. Add a TURN server for strict networks (office, VPN, some mobile carriers). */
    iceServers?: RTCIceServer[];
    /** ms until an unanswered call ends with "noAnswer" (default 30000) */
    ringTimeout?: number;
    /** $lib.tone "calling" / "ringing" beeps (default true) */
    ring?: boolean;
    /** getUserMedia constraints (default { video: true, audio: true }), falls back to audio only */
    constraints?: MediaStreamConstraints;
}

interface RecordAudioOptions {
    /** one or a list, the first the browser can record wins (default "audio/webm;codecs=opus"), e.g. ["audio/mp4", "audio/webm"] (Firefox has no mp4) */
    mimeType?: string | string[];
    /** ms between pieces for onChunk (default 5000) */
    timeslice?: number;
    /** bits per second (default 48000 = ~22 MB an hour) */
    bitrate?: number;
    /** every piece, in order (upload while recording: the first holds the webm header, the rest append to it); last = after stop() */
    onChunk?: (blob: Blob, last: boolean) => void;
}

interface LibAudioRecording {
    /** a stream's audio into the mix (tracks already in it are skipped) */
    add(stream: MediaStream | null | undefined): void;
    /** the mime type used */
    mimeType: string;
    /** stops -> the whole recording */
    stop(): Promise<Blob>;
}

interface LibRtc {
    config: RtcOptions;
    state: RtcState;
    callId: string | null;
    localStream: MediaStream | null;
    remoteStream: MediaStream | null;
    /** the other side sends video frames */
    remoteVideo: boolean;
    /** Date.now() when connected, for a call timer */
    connectedAt: number | null;
    /** my screen is shared in place of the camera */
    sharing: boolean;
    screenStream: MediaStream | null;
    on(event: "state", fn: (state: RtcState, info: { reason?: RtcEndReason; local?: boolean }) => void): void;
    on(event: "localStream" | "remoteStream", fn: (stream: MediaStream) => void): void;
    on(event: "remoteVideo", fn: (on: boolean) => void): void;
    /** also fires when the browser's "Stop sharing" bar is clicked, and with false when the call ends while sharing */
    on(event: "sharing", fn: (on: boolean, screenStream: MediaStream | null) => void): void;
    /** caller: camera, offer, send. true when the offer went out */
    start(): Promise<boolean>;
    /** every incoming signal. false = ignored (another call's, or an offer while busy: reply { type: "busy", callId } to its sender) */
    onSignal(signal: RtcSignal): boolean;
    /** callee: camera, answer, send */
    accept(): Promise<boolean>;
    /** ends the call and tells the other side (default reason "declined" while ringing, else "ended") */
    hangup(reason?: RtcEndReason): false;
    /** ends only here, sends nothing (e.g. answered in another tab). local = we ended it */
    end(reason?: RtcEndReason, local?: boolean): false;
    /** mute / camera off, returns the new enabled state; `on` forces it */
    toggle(kind: "audio" | "video", on?: boolean): boolean;
    /**
     * Screen in place of the camera (same video sender, no renegotiation), back to the camera when off. Returns the new
     * sharing state (false when the user cancels the picker). Not available on phones (no getDisplayMedia).
     */
    shareScreen(on?: boolean): Promise<boolean>;
    /** hangup + removes the pagehide listener */
    destroy(): void;
}

interface InDayTimeRangeResult {
    passed: number;
    left: number;
}

interface SanitizedAddress {
    map_url?: string;
    place_id?: string;
    formatted_address?: string;
    time_zone?: number;
    lat?: number;
    lng?: number;
    city?: string;
    postal_code?: string;
    sublocality?: string;
    state?: string;
    country?: string;
    countryCode?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN $lib INTERFACE
// ─────────────────────────────────────────────────────────────────────────────

interface Lib {
    config: LibConfig;

    // ── i18n ──────────────────────────────────────────────────────────────────
    /** Translate a dot-notation key. Supports {placeholder} and {placeholder | fallback} interpolation. */
    t: LibTranslate;

    // ── theme ─────────────────────────────────────────────────────────────────
    theme: LibTheme;

    // ── HTTP / Network ────────────────────────────────────────────────────────
    /**
     * Fetch wrapper. GET by default; auto-switches to POST when payload is non-empty.
     * Supports JSON, FormData (auto-detected when payload contains a File), and blob.
     * Returns { data } on success, { error } on failure.
     * @example const { data, error } = await $lib.request('/api/user', { userId: 123 });
     */
    request: LibRequestFn;

    /** Fetch a URL and return its content as a base64 data URI. */
    fetchFile(url: string): Promise<{ data?: string; error?: unknown }>;

    /**
     * Open a WebSocket connection (one per URL: calling it again returns the same one). The payload's other keys become
     * query params. It reconnects by itself after a close (every 2 s), and with servers that answer "ping" with "pong"
     * (npm-backend socket.js) it also replaces a connection that looks open but is dead (no pong within 30 s).
     * @example const ws = $lib.socket({ baseUrl: 'https://api.example.com', userId: 1, authToken: 'abc' });
     * ws.on('message', (data) => console.log(data)); ws.send({ hello: 1 });
     */
    socket(payload?: { baseUrl?: string; [key: string]: unknown }): LibSocket;

    /**
     * Post a message to all own iframes, the parent frame (when embedded), the opener and the opener's frames.
     * origin defaults to the real parent's origin (ancestorOrigins / referrer), else our own; pass "*" explicitly to broadcast.
     */
    postMessage(data: unknown, origin?: string): void;

    /**
     * In-page notifications + web push (works with the tab closed). One instance per service worker,
     * calling it again returns the same one with the new options merged in.
     * @example const notifications = $lib.pushNotifications({ publicKey, url: 'api/pushSubscribe' });
     * notifications.send({ title: 'Hi', body: '...', onclick: () => openChat() });
     * const { data: subscribed } = await notifications.toggleSubscription(true);
     */
    pushNotifications(options?: PushNotificationsOptions): LibPushNotifications;

    /**
     * 1:1 WebRTC call (camera + mic, mic only without a camera), no UI and no transport: signals go out through
     * your send() and come back through onSignal(). Non-trickle ICE: only offer / answer / hangup / busy.
     * The hangup is sent on pagehide too. Rings with $lib.tone("calling" / "ringing").
     * @example const call = $lib.rtc({ send: (signal) => $lib.request('api/callSignal', { to, signal, keepalive: true }) });
     * call.on('state', (state, { reason }) => ...); call.on('remoteStream', (s) => (video.srcObject = s));
     * socket.on('message', ({ call: signal }) => signal && call.onSignal(signal));
     * await call.start(); // or call.accept() when ringing; call.hangup(); call.toggle('audio'); call.shareScreen();
     */
    rtc(options: RtcOptions): LibRtc;
    /**
     * Audio recording of several streams mixed into one (a call: my mic + the others'), webm / Opus by default.
     * Remote (WebRTC) audio reaches the mix only while its stream also plays in a `<video>` / `<audio>` element.
     * The webm has no duration in its header (a MediaRecorder limitation): plays fine, some players can't seek.
     * @example const rec = $lib.recordAudio([localStream, remoteStream], { onChunk: (blob, last) => upload(blob) });
     * rec.add(stream); // a newcomer's audio, any time
     * const blob = await rec.stop(); // the whole recording
     */
    recordAudio(streams?: (MediaStream | null | undefined)[], options?: RecordAudioOptions): LibAudioRecording;

    // ── Cookies ───────────────────────────────────────────────────────────────
    cookies: LibCookies;

    // ── URL / Object serialization ────────────────────────────────────────────
    /**
     * Parse a cookie string, query string, or JSON string into a plain object.
     * @example $lib.uriToObject('key=val; key2=val2') → { key: 'val', key2: 'val2' }
     */
    uriToObject(val: string | Record<string, unknown>): Record<string, unknown>;

    /**
     * Serialize an object to a cookie/query string. "" / undefined → bare key, null / false → key=false.
     * @example $lib.objectToUri({ path: '/', 'max-age': 9999999, secure: '', debug: false }) → 'path=/;max-age=9999999;secure;debug=false'
     */
    objectToUri(val: string | Record<string, unknown>, delimiter?: string): string;

    /**
     * The URL query as the page's state (Back / Forward work): writes `query` into the URL as a new history entry
     * (`replace`: the current one) and into `config.urlQuery`. Back / Forward set `config.urlQuery` from the URL again,
     * so a page watches `$lib.config.urlQuery` (reactive under Vue) and shows what it says.
     * Values are strings in the URL (objects: JSON.stringify them); empty ones (null, undefined, "") are left out.
     * Does nothing when the URL is already that (no duplicate entries).
     * @example $lib.navigate({ view: "chat", conversation: 5 })  // → ?view=chat&conversation=5
     */
    navigate(query?: Record<string, unknown>, options?: { replace?: boolean }): void;

    /** Convert a plain object to FormData. */
    objToFormData(obj: Record<string, unknown> | File): FormData;

    /**
     * Sort an object's entries (or an array) by key, by a field, or matches of "field=value" first ("role='admin'" quotes ok).
     * Natural order ("item2" before "item10"), case-insensitive, numbers and Dates compared by value,
     * missing / null values always last (also when reversed). Numeric object keys get a "_" prefix so the order sticks.
     * @example $lib.sortObject(users, "age") / $lib.sortObject(users, "role=admin") / $lib.sortObject(obj, true) // reverse by key
     */
    sortObject<T extends Record<string, any> | any[]>(obj: T, sortKey?: string | boolean, reverse?: boolean): T;

    /**
     * Flatten a nested object to "a.b" keys. Dates are kept as values, empty objects / arrays stay as fresh empty ones.
     * @example $lib.flattenObject({ a: { b: 1 }, c: [5] }) → { "a.b": 1, "c.0": 5 }
     * @example $lib.flattenObject(obj, { separator: "/" }) → { "a/b": 1 }
     * @example $lib.flattenObject({ b: 1 }, { parentKey: "a" }) → { "a.b": 1 } // prefix every key
     */
    flattenObject(obj: Record<string, unknown>, options?: { separator?: string; parentKey?: string }): Record<string, unknown>;

    /**
     * Rebuild a nested object from "a.b" keys. Numeric parts become arrays, "__proto__" keys are skipped.
     * @example $lib.unflattenObject({ "a.b": 1, "c.0": 5 }) → { a: { b: 1 }, c: [5] }
     * @example $lib.unflattenObject({ "a/b": 1 }, { separator: "/" }) → { a: { b: 1 } }
     */
    unflattenObject(obj: Record<string, unknown>, options?: { separator?: string }): Record<string, unknown>;

    /**
     * Deep merge newObj into oldObj: numbers are added together (counters) when the old value is a number or missing,
     * anything else is overwritten.
     * @example $lib.mergeObjects({ views: { home: 2 } }, { views: { home: 3 } }) → { views: { home: 5 } }
     * @example $lib.mergeObjects(old, add, { separator: "/" }) // when keys contain dots
     */
    mergeObjects(oldObj: Record<string, unknown>, newObj: Record<string, unknown>, options?: { separator?: string }): Record<string, unknown>;

    /**
     * JSON.parse a value and every nested string that looks like a JSON object / array ("{" or "[").
     * Other strings ("123", "true") stay strings. Objects are parsed in place.
     * @example $lib.deepJsonParse('{"a":"{\\"b\\":1}"}') → { a: { b: 1 } }
     */
    deepJsonParse(obj: unknown): any;

    // ── Dates ─────────────────────────────────────────────────────────────────
    /**
     * Format a date. Returns "today" / "yesterday" / "tomorrow" for near dates.
     * Accepts timestamps (ms or s), ISO strings, or Date-parseable strings.
     * hideToday (with fullTime): today's dates show only the time, without the "today, " prefix.
     * @example $lib.formatDate(Date.now(), { fullTime: true }) → 'today, 14:32'
     * @example $lib.formatDate(Date.now(), { fullTime: true, hideToday: true }) → '14:32'
     */
    formatDate(
        date?: number | string | Date | Omit<Parameters<typeof Intl.DateTimeFormat>[1], never>,
        options?: Intl.DateTimeFormatOptions & { fullTime?: boolean; hideToday?: boolean; format?: string },
    ): string | null;

    /**
     * Format a duration in seconds to a human-readable string ("now" under a minute). short: only the biggest unit.
     * "clock": m:ss, h:mm:ss from an hour (call / media durations).
     * @example $lib.secToTime(3661) → '1h 01min'; $lib.secToTime(3661, true) → '1h'
     * @example $lib.secToTime(222, 'clock') → '3:42'; $lib.secToTime(3725, 'clock') → '1:02:05'
     */
    secToTime(seconds: number, short?: boolean | "clock"): string | undefined;

    /** Returns a timezone-corrected millisecond timestamp for a date string. */
    dateToMillisec(date?: string): number;

    /** Returns a YYYY-MM-DD string for a date (timezone-corrected). */
    calendarDate(date?: number | string | Date): string;

    /**
     * Compute range metadata between two dates.
     * @returns { rangeLength, today (1-based day index), currentDay (null if outside range), challengeStatus }
     */
    dateRange(from: string, to: string): DateRangeResult | null;

    /** Returns 1 if DST is active, 0 otherwise. Caches result on Date.isDST. */
    DTStimezoneOffset(): 0 | 1;

    /**
     * Check if the current time falls within a day+time window.
     * @param day 0=Sunday … 6=Saturday (Date.getDay())
     * @param timeStart decimal hour e.g. 9.30 = 09:30
     * @param timeEnd   decimal hour e.g. 17.00
     */
    inDayTimeRange(opts: { day: number; timeStart: number; timeEnd: number; timeZone?: number }): InDayTimeRangeResult | undefined;

    // ── Text / String ─────────────────────────────────────────────────────────
    /** Convert markdown-ish text to HTML (bold, underline, italic, sanitized). */
    markdown(text: string): string;

    /**
     * Syntax-highlight a code snippet to HTML spans (HTML, or basic CSS / JS when there are no tags).
     * @example document.innerHTML = $lib.codeSnippet(myHtmlString, { color: ['steelblue', 'orange'], indent: 4 })
     * @param options.color [tag, attribute, value, keyword, function, number] colors,
     * default: vscode's Light+ / Dark+ colors via light-dark().
     * Missing ones reuse the last given, so a single string colors them all. Text between tags is always CanvasText, punctuation inherits.
     * @param options.indent spaces per nesting level in the output (default 2; source is assumed to use 4)
     */
    codeSnippet(text: string, options?: { color?: string | string[]; indent?: number }): string;

    /**
     * Shorten text to maxLength by cutting out the middle and inserting a filler.
     * @example $lib.shortenText("a-very-long-file-name.txt", { maxLength: 12 }) // "a-ve[..].txt"
     * @param options.maxLength default 100
     * @param options.filler default "[..]"
     */
    shortenText(text: string, options?: { maxLength?: number; filler?: string }): string;

    /** Convert URLs in a string to anchor tags. */
    formatText(str: string): string;

    /** Wrap occurrences of substr in a string with <b class="text-primary">. */
    accentSubstr(str: string, substr: string): string;

    /**
     * Format a number as currency (default USD, en-US).
     * @example $lib.formatMoney(1234.5) → '$1,234.50'
     * @example $lib.formatMoney(1234.5, { currency: 'EUR' }) → '€1,234.50'
     */
    formatMoney(value: number, options?: { currency?: string; locale?: string }): string;

    /** Round to 2 decimal places as a string with trailing zeros. @example $lib.roundMoney(1.2) → '1.20' */
    roundMoney(float: number): string;

    /**
     * Abbreviate large numbers. When bites=true uses kb/mb/gb/tb suffixes; "bytes" = a file size (1024-based, "B", "KB", "MB"…).
     * @example $lib.shortCount(1500) → '1.5K'
     * @example $lib.shortCount(350000, 'bytes') → '341.8 KB'
     */
    shortCount(value: number, bites?: boolean | "bytes"): string;

    // ── Crypto ────────────────────────────────────────────────────────────────
    /**
     * Encryption with compression, async. Browsers (https and http) and Node.
     * - crypto.subtle available (https / Node): AES-256-GCM, 3-part hash. Salt key = PBKDF2-SHA256 (600k, ~0.3 s once per salt, cached).
     * - no crypto.subtle (plain http) or compat: true: pure-JS ChaCha20-Poly1305, 2-part hash. Weaker salt stretching.
     *   2-part hashes decrypt everywhere; 3-part hashes need crypto.subtle (an http page can't read them -> use compat).
     * - publicKey mode: X25519 (WebCrypto, or pure JS on http) + a one-time key per hash.
     * @example
     * const hash = await $lib.crypto.do({ a: 1 }, { salt: "myKey" });
     * await $lib.crypto.undo(hash, { salt: "myKey" }); // → { data: { a: 1 } } | { error: "wrong_salt" }
     *
     * const { publicKey, privateKey } = await $lib.crypto.keys(SERVER_SECRET + userId); // server
     * const h = await $lib.crypto.do({ a: 1 }, { publicKey });                           // browser
     * await $lib.crypto.undo(h, { privateKey });                                         // server → { data: { a: 1 } }
     */
    crypto: LibCrypto;

    /**
     * Generate a random token. type='number' for digits only, type='date' appends a time-based suffix.
     * @example $lib.createToken({ length: 8, type: 'number' }) → '48213590'
     */
    createToken(options?: { length?: number; type?: "number" | "date" }): string;

    // ── Password ──────────────────────────────────────────────────────────────
    /** Returns a strength score 0–4. */
    passwordStrength(password: string): number;

    /**
     * Detailed password validation.
     * @example const r = $lib.validatePassword('Abc@1234'); r.isValid // true
     */
    validatePassword(password: string, options?: { securityFactor?: number; passwordLength?: number }): ValidatePasswordResult;

    // ── DOM / Effects ─────────────────────────────────────────────────────────
    /**
     * Attach a ripple or particle effect to an element.
     * Can also be called with an Event directly (e.g. from an onclick handler).
     * @example $lib.elementEffect(btn, { effect: 'dot' })
     * @example $lib.elementEffect(event) // pass event directly for one-shot
     */
    elementEffect(element: HTMLElement | Event, options?: ElementEffectOptions): void;

    /**
     * Print an element in an isolated iframe.
     * @example $lib.printElement('#invoice', { title: 'Invoice #42' })
     */
    printElement(el: HTMLElement | string, options?: { title?: string }): void;

    /**
     * Scroll a scrollable element to an offset. Auto-finds the nearest scrollable ancestor.
     * @example $lib.scrollInElement(myDiv, { direction: 'bottom' })   // scroll to bottom
     * @example $lib.scrollInElement({ offset: 0, behavior: 'smooth' })  // scroll document top
     */
    scrollInElement(el?: HTMLElement | string | ScrollInElementOptions, options?: ScrollInElementOptions): void;

    /**
     * Walk up from el and return the nearest scrollable ancestor (or document.documentElement as fallback).
     * axis: "y" (default) scrolls up / down, "x" sideways, "both" either way.
     */
    getScrollableParent(el: Element | string, options?: { axis?: "y" | "x" | "both" }): Element;

    /**
     * Intersection observer helper.
     * @returns The created IntersectionObserver (can call .disconnect() on it)
     */
    intersectionObserver(options: IntersectionObserverOptions, callback: (entry: IntersectionObserverEntry) => void): IntersectionObserver | undefined;

    /**
     * Resize observer helper.
     * @returns The created ResizeObserver
     */
    resizeObserver(el: Element | string, callback: (entry: ResizeObserverEntry) => void): ResizeObserver | undefined;

    /**
     * Animate the text content of every element matched by selector counting up from 0 to its
     * current numeric content, triggered as each element scrolls into view.
     * @example $lib.counterIncrementer({ selector: '.stat-number', speed: 150 }, (el) => console.log('done', el))
     */
    counterIncrementer(options: { selector: string; speed?: number }, callback?: (el: Element) => void): void;

    // ── Avatar / Images ───────────────────────────────────────────────────────
    /**
     * Generate a colored SVG initials-avatar data URI from a text label (e.g. a person's name).
     * Color is deterministic from the text; font size auto-shrinks to fit when length > 3.
     * @example $lib.avatarText('John Doe', { length: 2 }) → 'data:image/svg+xml;base64,...'
     */
    avatarText(str: string, options?: { length?: number; color?: string }): string;

    /** Generate a colored SVG file-type avatar data URI from a filename (uses its extension). */
    avatarImg(str: string): string;

    /** Capture a video thumbnail at t=2s as a JPEG data URI. */
    videoThumb(file: File): Promise<string | null>;

    // ── File handling ─────────────────────────────────────────────────────────
    /**
     * Open a file picker dialog and return selected files.
     * @example const { data, error } = await $lib.uploadFile({ maxSize: 5, accept: 'image/*' })
     */
    uploadFile(options?: UploadOptions): Promise<UploadResult>;

    /**
     * Resize and compress an image file. Converts to JPEG by default (PNG when preserveAlpha=true).
     * Optionally stamps a timestamp/author bar.
     * Returns the same file untouched for a non-image, or an image the browser can't decode (tiff, heic…): compare with `===`.
     */
    imgCompress(file: File, options?: ImgCompressOptions): Promise<File>;

    /** Convert a File to a base64 data URI. */
    fileToBase64(file: File): Promise<string | null>;

    /** Convert a base64 data URI to a File. */
    Base64ToFile(base64: string, fileName?: string): Promise<File>;

    /** Fetch a URL and return it as a Blob. */
    fileToBlob(url: string): Promise<Blob>;

    /** Convert a URL-safe base64 string to a Uint8Array (for push subscription keys). */
    urlBase64ToUint8Array(base64: string): Uint8Array;

    // ── Geography ─────────────────────────────────────────────────────────────
    /** Request the user's GPS position. Resolves with { geo } or { error }. */
    getLocation(options?: { enableHighAccuracy?: boolean; timeout?: number; maximumAge?: number }): Promise<LocationResult>;

    /**
     * Haversine distance between two lat/lng points.
     * Returns km by default, miles when isImperial=true.
     */
    calcDistance(latLng1: LatLng, latLng2: LatLng, isImperial?: boolean): number;

    /** Normalize a Google Places result into a flat address object. */
    sanitizeGoogleAddress(address: any): SanitizedAddress;

    // ── Social / URL metadata ─────────────────────────────────────────────────
    /** Build a generic link element: an <a> when url is set, otherwise a <div>. Used internally by socialLink/postFormatter. */
    createLink(options?: { url?: string; icon?: string; iconColor?: string; rightContent?: string; title?: string; classList?: string; style?: string; id?: string; simple?: boolean }): HTMLElement;

    /** Build an <iframe> element with sensible default attributes (16:9, no border, allow embed permissions). */
    createIframe(url: string, options?: { sandbox?: boolean | string; classList?: string; style?: string; id?: string }): HTMLIFrameElement;

    /** Detect which social platform a URL belongs to (by its host: "my facebook.mp4" isn't one); returns {} when unmatched. */
    socialLink(url: string, options?: { classList?: string; style?: string }): SocialLinkResult | Record<string, never> | undefined;

    /**
     * Parse a video URL into an embeddable <iframe>.
     * Supports YouTube, Vimeo, Facebook Watch/Reel, PornHub, XVideos.
     */
    videoLink(url: string, options?: { classList?: string; style?: string }): VideoLinkResult;

    /**
     * Fetch URL metadata (content type, title, favicon, cover image, etc.).
     * Optionally falls back to a server proxy when client-side fetch fails (CORS).
     */
    urlMetadata(url: string, options?: { metaServerUrl?: string }): Promise<{ data?: UrlMetadataResult; error?: unknown }>;

    /**
     * Format a post into a new DocumentFragment (the source is never changed): strips src/href elements to bare URLs,
     * runs markdown, keeps only formatting tags without attributes (b i u s em strong code pre p div span br hr ul ol li
     * blockquote h1-h6 sub sup mark small del ins table...; script/style/template are dropped, other tags unwrapped), and
     * replaces bare URLs with video embeds / social links / rich link previews (fetched async via urlMetadata).
     * [title](url) shows the title instead of the URL.
     * @example el.replaceChildren($lib.postFormatter(html, { metaServerUrl: 'https://api.example.com/meta' }))
     */
    postFormatter(source: HTMLElement | string, options?: { metaServerUrl?: string }): DocumentFragment;

    /** Parse a browser user-agent string. */
    userAgent(userAgent: string): UserAgentResult;

    // ── Translation / Speech ──────────────────────────────────────────────────
    /**
     * Translate text via Google Translate public API.
     * @example const { translation, from } = await $lib.freeTranslate('hello', { to: ['es', 'fr'] })
     */
    freeTranslate(text: string, options?: { from?: string; to?: string | string[]; threshold?: number }): Promise<FreeTranslateResult>;

    /**
     * Speak text using the Web Speech API. A new call stops the one still speaking.
     * The callback gets each spoken word ({ boundary, spokenWord }), then the same result the promise resolves.
     * @example await $lib.textToSpeach('Hello world', { lang: 'en-US', speed: 1.5 })
     * @example $lib.textToSpeach('Hello', ({ spokenWord, end }) => { ... })
     */
    textToSpeach(text: string, options?: TextToSpeachOptions, callback?: (event: TextToSpeachResult) => void): Promise<TextToSpeachResult>;
    textToSpeach(text: string, callback?: (event: TextToSpeachResult) => void): Promise<TextToSpeachResult>;

    /**
     * Generated sound (WebAudio, no files). Presets: notification (two-note chime), calling (low double beep, repeats),
     * ringing (high double beep, repeats), + overrides; or your own options. Returns stop(), which ends a repeating sound;
     * null for an unknown preset name. Browsers play it only after the user has interacted with the page.
     * @example $lib.tone('notification'); const stop = $lib.tone('ringing'); stop();
     * @example $lib.tone('calling', { volume: 0.2 }); $lib.tone({ notes: [523, 784], duration: 0.15 });
     */
    tone(sound?: "notification" | "sent" | "calling" | "ringing" | (string & {}) | ToneOptions, overrides?: ToneOptions): (() => void) | null;

    /**
     * Speech recognition via the Web Speech API. Calling it again while listening stops it
     * (one button toggles); that call resolves { stopped: true }.
     * The callback gets the live text ({ text, interim: true }), then the same result the promise resolves.
     * @example const { text, error } = await $lib.speachToText({ lang: 'en-US', silence: 2000 })
     * @example $lib.speachToText(({ text, interim }) => { input.value = text })
     */
    speachToText(options?: SpeachToTextOptions, callback?: (event: SpeachToTextResult) => void): Promise<SpeachToTextResult>;
    speachToText(callback?: (event: SpeachToTextResult) => void): Promise<SpeachToTextResult>;

    // ── Hotkeys ───────────────────────────────────────────────────────────────
    /**
     * Register a global keyboard shortcut.
     * @example $lib.hotKey('Ctrl+S', () => save())
     * @example $lib.hotKey('Shift+Alt+D', handler)
     */
    hotKey(combo: string, handler: (event: KeyboardEvent) => void): void;

    // ── Misc ──────────────────────────────────────────────────────────────────
    /** Copy text to the clipboard. Uses navigator.clipboard with execCommand fallback. */
    copyToClipboard(text: string): string | undefined;

    /** Returns true if the page is running inside an iframe. */
    isIframe(): boolean;

    /** Deterministic hash of a string to a number in range [1, max]. */
    stringToIntHashNum(string: string, options?: { max?: number }): number;

    /**
     * Console help, read from this lib.d.ts (must sit next to lib.js).
     * No query → overview of $lib members, components and doc sections.
     * With query → every doc paragraph mentioning it (case-insensitive).
     * @example $lib.help()
     * @example $lib.help("request") / $lib.help("--w") / $lib.help("lib-tabs")
     */
    help(query?: string): void;
}

declare const $lib: Lib;

// ─────────────────────────────────────────────────────────────────────────────
// WEB COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * <lib-avatar>
 * Renders a single internal <img> (object-fit: cover, absolute-positioned to fill the
 * component) — one real network request per src, with native load/error behavior. Falls
 * back to a built-in gray-person SVG when the image fails to load and nothing else is set.
 * Optionally displays a status badge dot at any corner.
 *
 * @attr src            Image URL. Empty/absent shows the built-in fallback image.
 * @attr size           CSS size value applied to width & height (e.g. "40px", "2rem")
 * @attr badge          CSS color for the status dot (e.g. "limegreen", "#ff0000", "var(--red)"). Absent, "null" or
 *                      "undefined" = no badge; empty ("") = a --primary dot.
 *                      Changing the badge more than 4s after the last ring plays a 3s --spinner ring around the dot
 *                      (in the badge color) to draw attention to the change, e.g. online → busy.
 * @attr badge-position Corner position: "top-right" (default), "top-left", "bottom-right", "bottom-left"
 *
 * @event error  Fired when the current src fails to load, after the built-in gray-person
 *               fallback has already been applied to the internal <img>. Reassign el.src
 *               (or e.target.src) inside the handler to replace it with your own fallback
 *               image, e.g. a generated avatar from $lib.avatarText()/$lib.avatarImg().
 *
 * IMPORTANT (list/v-for usage): key list rows by a stable id (e.g. conversation_id), never
 * by array index. An index key lets the framework reuse the same <lib-avatar> DOM node
 * across different underlying items when the list reorders, which can leave a previous
 * item's failed/fallback image state on a node that now represents a different item.
 *
 * @example
 * <lib-avatar src="https://…/photo.jpg" size="48px" badge="limegreen" badge-position="bottom-right"></lib-avatar>
 * el.src = 'https://…/new.jpg';
 * el.badge = 'red';
 * el.addEventListener('error', (e) => { e.target.src = $lib.avatarText('Jane Doe'); });
 */
interface LibAvatarElement extends HTMLElement {
    src: string;
    size: string;
    badge: string;
    badgePosition: string;
    addEventListener(type: "error", listener: (e: Event) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions): void;
}

/**
 * <lib-carousel>
 * CSS scroll-snap horizontal carousel. Children are slides.
 * Use `init-section` attribute to specify the initial active slide index (0-based).
 *
 * @attr init-section  Zero-based index of initial slide (default: 0)
 *
 * @example
 * <lib-carousel init-section="1">
 *   <div>Slide 1</div>
 *   <div>Slide 2</div>
 * </lib-carousel>
 */
interface LibCarouselElement extends HTMLElement {}

/**
 * <lib-masonry>
 * Responsive masonry grid (cards of different heights packed in columns, no gaps).
 * Columns = as many as fit at min-width; re-laid out when the width, a card's size, an image
 * or the children change. Cards may fill holes out of DOM order (grid-auto-flow: dense).
 *
 * @attr gap        Space between cards in px (default: 16)
 * @attr min-width  Minimum column width in px (default: 300)
 * @attr duration   Column-change animation in ms, 0 = none (default: 200)
 * @attr role       "list" → non-link / non-button children get role="listitem"
 *
 * Children:
 * @attr col-span   Columns to span ("2"; clamped to the columns there are) or "full" (the whole row); may change live
 *
 * @example
 * <lib-masonry gap="16" min-width="300">
 *   <div col-span="full">Header</div>
 *   <div col-span="2">Wide card</div>
 *   <div>Card</div>
 * </lib-masonry>
 */
interface LibMasonryElement extends HTMLElement {}

/**
 * <lib-datepicker>
 * A date / month field with its own calendar: a native popover in the page (the field is its <button popovertarget>, so the
 * browser opens / closes it: light dismiss, Esc, focus back), anchored under the field and flipping up / to the left to stay
 * in the window (position-area). « ‹ month year › », the week from the locale's first day (Monday in "bg"), names from Intl
 * in $lib.config.locale; ✕ clears, Today. type="month": ‹ year › and 12 months. Every attribute is live (Vue may change
 * any). Touch screens and other types (datetime-local) use the browser's native picker. A hidden <input> holds the value.
 *
 * @attr value        ISO date string "YYYY-MM-DD" or "YYYY-MM" depending on type
 * @attr placeholder  Label shown when no date is selected
 * @attr type         "date" (default) | "month"
 * @attr min / max    "YYYY-MM-DD": days outside are grayed out (e.g. a To that can't be before its From)
 * @attr disabled     Boolean attribute — disables interaction
 *
 * @prop value  get/set the date value as an ISO string
 *
 * @event input / change  From the inner <input> (bubbling): e.target.value is the picked value ("" after ✕)
 *
 * @example
 * <lib-datepicker value="2025-06-01" placeholder="Select date"></lib-datepicker>
 * <lib-datepicker :value="to" :min="from" @change="to = $event.target.value"></lib-datepicker>
 * el.value = '2025-12-31';
 */
interface LibDatepickerElement extends HTMLElement {
    value: string;
    type: "date" | "month";
    disabled: boolean;
    addEventListener(type: "change", listener: (e: Event) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions): void;
}

/**
 * <lib-emojis>
 * Emoji picker grid. Click an emoji to fire an `input` event.
 *
 * @prop value  Write-only: set to pre-filter/highlight an emoji category (implementation-specific)
 *
 * @event input  detail: emoji string (e.g. "😀")
 *
 * @example
 * <lib-emojis></lib-emojis>
 * el.addEventListener('input', e => console.log(e.detail)); // "😀"
 */
interface LibEmojisElement extends HTMLElement {
    value: string;
    addEventListener(type: "input", listener: (e: CustomEvent<string>) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions): void;
}

/**
 * <lib-iconify>
 * Renders an Iconify icon. Local icons first: config.iconsPath (default "/icons.json",
 * `{ "prefix:name": "<svg>…</svg>" }`) is fetched once. A monochrome one (its svg uses `currentColor`: mdi and most
 * sets) is a mask on the icon's ::before filled with its color, so the color is live CSS: color="currentColor" follows
 * the parent's text color as it changes (a selected button, hover, transitions), var(--primary) follows the theme;
 * the element's own box-shadow / background (--pulse) are untouched ([mono] marks it). A multi-colour one is a
 * background-image. Icons missing there (or no file at all) fall back to api.iconify.design (color resolved once).
 * Animated local svgs (<animate>) get a per-element unique url, so each icon runs its own
 * animation from the start instead of sharing one timeline (stable per element, re-renders don't restart it).
 *
 * icon / color / size work as attributes or properties (Vue binds them as properties); either way the
 * attributes always show the current values, so CSS and selectors like lib-iconify[icon^="mdi:"] work.
 *
 * @attr icon     Iconify icon identifier e.g. "mdi:home" or "simple-icons:github" (default: "line-md:confirm-circle", or the element's text)
 * @attr color    CSS color: currentColor, var(), Canvas, color-mix() etc. (default: "gray")
 * @attr size     CSS size (default: "1rem")
 * @attr nocache  Boolean — skip the browser cache for api.iconify.design icons
 *
 * @example
 * <lib-iconify icon="mdi:account" size="24px" color="#333"></lib-iconify>
 */
interface LibIconifyElement extends HTMLElement {
    icon: string;
    color: string;
    size: string;
    nocache: boolean;
}

/**
 * <lib-knob>
 * Circular drag knob input (rotary control). Value is an integer 0–100.
 *
 * @attr value  Initial value as a string "0"–"100" (default: "0")
 *
 * @prop value  get/set as an integer 0–100
 *
 * @event input   Fired continuously while dragging. No detail — read el.value.
 * @event change  Fired on drag end. No detail — read el.value.
 *
 * @example
 * <lib-knob value="50"></lib-knob>
 * el.addEventListener('change', e => console.log(e.target.value)); // 72
 */
interface LibKnobElement extends HTMLElement {
    value: number;
    addEventListener(type: "input" | "change", listener: (e: Event) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions): void;
}

/**
 * <lib-layout>
 * Full-screen scroll-snap layout. Children are sections.
 * Touch/wheel snaps to adjacent sections; edge swipe navigates.
 *
 * @attr init-section  Zero-based index of initial section (default: 0)
 *
 * @example
 * <lib-layout>
 *   <section>Page 1</section>
 *   <section>Page 2</section>
 * </lib-layout>
 */
interface LibLayoutElement extends HTMLElement {}

/**
 * <lib-popup-menu>
 * Popover-based dropdown. Place a `[slot="trigger"]` child as the toggle button
 * and a `[slot="content"]` child as the popover body.
 *
 * @attr close-on-scroll  Boolean — close the popover when the page is scrolled
 * @attr no-autofocus     Boolean — don't focus the first focusable element when the popover opens
 * @attr close-on-click   Boolean — close the popover on any click inside the content
 *
 * Elements with [close-popup] inside the content always close it on click
 * (works even with @click.stop on them).
 *
 * The content gets `background: Canvas` (follows the theme), rounded corners and a thin outline.
 * Its direct children are stretched to width:100%, so menu items fill the popover.
 *
 * @event toggle  Fires on the content element when the popover opens/closes.
 *   Use e.newState === "open" / "closed" to detect state.
 *
 * @example
 * <lib-popup-menu>
 *   <button slot="trigger">Open</button>
 *   <div slot="content">Menu content</div>
 * </lib-popup-menu>
 */
interface LibPopupMenuElement extends HTMLElement {
    closeOnScroll: boolean;
    addEventListener(type: "toggle", listener: (e: ToggleEvent) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions): void;
}

/**
 * <lib-popup-msg>
 * Fixed-position notification/toast component. Accepts a JSON array of messages.
 * Auto-hides after `autohide` ms (default: 8000). Stacks multiple messages.
 *
 * @attr message          JSON string — array of message objects OR a single object. Read once at
 *                        connect only — there is no observedAttributes wiring, so setAttribute()
 *                        calls made AFTER the element is connected do nothing; use the `message`
 *                        PROPERTY setter instead for any update after initial mount.
 * @attr position         "top-right" (default) | "top-left" | "bottom-right" | "bottom-left" | "center" — read once at connect only, same caveat as above
 * @attr autohide         Milliseconds before auto-close (default: 8000). Set to 0 to disable. Read once at connect only, same caveat as above
 * @attr compactduplicates Boolean — merge duplicate messages and show a count badge. Read once at connect only, same caveat as above
 *
 * @prop message  set to replace messages programmatically (array or object) — this IS reactive and re-renders
 * @prop position         (getter) current position string
 * @prop autohide         (getter) current autohide ms
 * @prop compactduplicates (getter) boolean
 *
 * Message object shape: { title?, description?, img?, icon?, position? }
 *
 * @method close(state?)  Manually close the notification
 * @method showHide()     Show the notification and restart the autohide timer
 *
 * @event close  detail: "button" | "auto" | string
 *
 * @example
 * <lib-popup-msg position="bottom-right" autohide="5000"></lib-popup-msg>
 * el.message = [{ title: 'Done', description: 'File saved', img: '/avatar.jpg' }];
 */
interface LibPopupMsgElement extends HTMLElement {
    message: Array<{ title?: string; description?: string; img?: string; icon?: string; position?: string }> | { title?: string; description?: string };
    readonly position: string;
    readonly autohide: number;
    readonly compactduplicates: boolean;
    close(state?: string): void;
    showHide(): void;
    addEventListener(type: "close", listener: (e: CustomEvent<string>) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions): void;
}

/**
 * <lib-resizable-containers>
 * Drag-to-resize split pane. Direct children become resizable panes separated by drag handles.
 *
 * @attr direction  "horizontal" (default) | "vertical"
 *
 * @example
 * <lib-resizable-containers direction="horizontal">
 *   <div>Left pane</div>
 *   <div>Right pane</div>
 * </lib-resizable-containers>
 */
interface LibResizableContainersElement extends HTMLElement {
    readonly vertical: boolean;
}

/**
 * <lib-rich-textarea>
 * A <textarea>-backed input with a bold/italic/underline toolbar (wraps the current
 * selection in ** / _ / __ markdown-style markers) and an emoji picker (<lib-emojis>).
 *
 * @attr value  Initial plain-text content
 *
 * @prop value  get/set plain-text content string
 *
 * @event input  No detail — read el.value (or the event itself, which has a patched .toString()).
 *
 * @example
 * <lib-rich-textarea value="Hello"></lib-rich-textarea>
 * el.addEventListener('input', e => console.log(el.value));
 */
interface LibRichTextareaElement extends HTMLElement {
    value: string;
    addEventListener(type: "input", listener: (e: Event) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions): void;
}

/**
 * <lib-tabs>
 * Tab bar. Each direct `<tab>` child becomes one tab: its `name` attribute is used as
 * the header label, and its inner content becomes the panel body (any other attributes
 * on `<tab>` are copied over to the generated panel <section>).
 *
 * Overflow: when the headers don't fit, the ones that don't fit move into a ⋮ <lib-popup-menu>
 * at the right end of the nav. Picking one from there activates it and moves it into the
 * last visible slot (the active tab is never hidden). Re-laid out on resize, tab change and name change.
 * The nav takes its width from <lib-tabs> (contain: inline-size), not from the tab names,
 * so give <lib-tabs> a width if its content is narrow.
 *
 * The active header is underlined and fake-bold (text-shadow), so its width doesn't shift.
 *
 * @method activateTab(index)  Programmatically switch to a tab by 0-based index
 * @event change  detail = the activated header's text
 *
 * @example
 * <lib-tabs>
 *   <tab name="Tab 1">Content 1</tab>
 *   <tab name="Tab 2">Content 2</tab>
 * </lib-tabs>
 * el.activateTab(1);
 */
interface LibTabsElement extends HTMLElement {
    activateTab(index: number): void;
}

/**
 * <lib-folder-picker>
 * Hierarchical folder-tree picker with popover dropdown.
 * Can be loaded from a flat URI list or a nested tree object.
 *
 * @attr selected     Currently selected path string (e.g. "projects/web/src") — reactive, mirrors the `selected` prop
 * @attr placeholder  Trigger label when nothing is selected (default: "Pick a folder…") — read once at render, NOT a JS prop; use setAttribute, not el.placeholder
 * @attr editable     Boolean — show rename button on each folder row — attribute only, NOT a JS prop
 * @attr addable      Boolean — show add-subfolder button + "New folder" footer button — attribute only, NOT a JS prop
 * @attr disabled     Boolean — disables the trigger (opacity 0.5, pointer-events none) — attribute only, NOT a JS prop
 *
 * @prop value     get: returns a deep clone of the internal tree object { [name]: { [child]: … } }
 *                 set: accepts a tree object OR an array of path strings (URI list)
 *                      e.g. ['projects/web', 'projects/api', 'docs']
 * @prop selected  get/set: the currently selected path string (reactive — also observed as an attribute)
 *
 * @event input   Fired when the tree structure changes (add / rename).
 *   detail: { oldPath: string | null, newPath: string }
 *   oldPath is null when a new folder is created.
 *
 * @event change  Fired when the selected path changes.
 *   detail: string — the new selected path
 *
 * @example
 * <lib-folder-picker editable addable placeholder="Choose folder…"></lib-folder-picker>
 *
 * // Set tree from URI list:
 * el.value = ['projects/web/src', 'projects/api', 'docs/readme'];
 *
 * // Set tree directly:
 * el.value = { projects: { web: { src: {} }, api: {} }, docs: {} };
 *
 * // Read current selection:
 * console.log(el.selected); // "projects/web/src"
 *
 * // Listen for selection changes:
 * el.addEventListener('change', e => console.log(e.detail)); // "projects/web"
 *
 * // Listen for structural changes (rename / add):
 * el.addEventListener('input', e => console.log(e.detail)); // { oldPath: 'docs', newPath: 'documentation' }
 */
interface LibFolderPickerElement extends HTMLElement {
    value: Record<string, unknown> | string[];
    selected: string;
    addEventListener(type: "change", listener: (e: CustomEvent<string>) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: "input", listener: (e: CustomEvent<{ oldPath: string | null; newPath: string }>) => void, options?: AddEventListenerOptions): void;
    addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: AddEventListenerOptions): void;
}

// ─────────────────────────────────────────────────────────────────────────────
// GLOBAL AUGMENTATION
// ─────────────────────────────────────────────────────────────────────────────

declare global {
    interface Window {
        $lib: Lib;
        $app?: Record<string, unknown>;
    }

    interface HTMLElementTagNameMap {
        "lib-avatar": LibAvatarElement;
        "lib-carousel": LibCarouselElement;
        "lib-datepicker": LibDatepickerElement;
        "lib-emojis": LibEmojisElement;
        "lib-iconify": LibIconifyElement;
        "lib-knob": LibKnobElement;
        "lib-layout": LibLayoutElement;
        "lib-masonry": LibMasonryElement;
        "lib-popup-menu": LibPopupMenuElement;
        "lib-popup-msg": LibPopupMsgElement;
        "lib-resizable-containers": LibResizableContainersElement;
        "lib-rich-textarea": LibRichTextareaElement;
        "lib-tabs": LibTabsElement;
        "lib-folder-picker": LibFolderPickerElement;
    }

    interface Console {
        success(...args: unknown[]): void;
    }
}

// ─────────────────────────────────────────────────────────────────────────────
// VUE 3 AUGMENTATION (only effective when @vue/runtime-core is installed)
// ─────────────────────────────────────────────────────────────────────────────

declare module "@vue/runtime-core" {
    interface ComponentCustomProperties {
        $lib: Lib;
        $t: LibTranslate;
    }
}

export {};
