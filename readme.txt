=== Judela Content Blocks ===
Contributors: judela33
Tags: blocks, gutenberg, table of contents, testimonials, youtube
Requires at least: 6.6
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 0.5.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Table of contents, testimonials, lite YouTube / Vimeo video, FAQ, countdown, callout and more. Native, lightweight and accessible blocks.

== Description ==

**Judela Content Blocks** adds the components every agency rebuilds on each project — designed to feel 100 % native in the WordPress block editor.

No page builder, no jQuery, no settings maze: each block is configured in the editor sidebar, like a core block, and only loads its CSS and JavaScript on pages that use it.

= Blocks included =

* **Interactive Card** — one block, six layouts: classic, glassmorphism, overlay, 3D flip, horizontal and expandable. Image or icon, kicker, title, text, button, whole-card link, five accent gradients and hover effects.
* **Before / After** — compare two images with a horizontal or vertical slider. Keyboard, touch and screen-reader friendly (built on a native range input), optional "follow the mouse", five aspect ratios.
* **Smart FAQ** — accordions built on native `<details>` (work without JavaScript), instant accent-insensitive search, category filters, single or multiple open, deep links to any question and FAQPage structured data.
* **Logo Showcase** — client or partner logos in a grid or an infinite marquee: uniform heights, grayscale until hover, optional tiles and links. Pause button, pause on hover / focus, and no motion for visitors who prefer reduced motion (WCAG 2.2.2).
* **Table of Contents** — built automatically from the page headings: nested numbered lists, collapsible with native `<details>`, optional highlight of the section being read (less than 1 KB of JavaScript), anchors added automatically.
* **Testimonials** — customer reviews in a grid or a native scroll-snap carousel (no slider library): quote, star rating announced to screen readers, photo or initials, three styles.
* **Stats Counter** — key figures that count up when they come into view. The final values are in the HTML (readable without JavaScript and by search engines); no animation for visitors who prefer reduced motion.
* **Lite Video** — YouTube or Vimeo without loading the player until the visitor clicks play: the thumbnail is copied once to your site and converted to WebP, privacy-enhanced mode, no third-party cookies before playback.
* **Icon List** — icons instead of bullets for benefits, what is included, pros and cons: per-item icons, three icon styles, one to three columns, no JavaScript.
* **Callout** — a highlighted box for a tip, a warning, key takeaways or a note: six types, four styles, any blocks inside, no JavaScript.
* **CTA Banner** — a call-to-action section with kicker, title, text, buttons and a reassurance line: centered, split or with an image, on a gradient, dark, soft or light background. No JavaScript.
* **Countdown** — a countdown to a date for an offer, a launch or an event: cards, solid or minimal style, then a message or nothing once it ends. The numbers are rendered by the server, so they are correct without JavaScript and on cached pages; screen readers hear the end date instead of a ticking clock.

= Why Judela Content Blocks? =

* **Native** — built with the Block API, `block.json` and server-side rendering: no "invalid content" errors when the plugin updates.
* **Lightweight** — per-block assets loaded on demand; most blocks need no JavaScript at all, the others about 1 KB at most.
* **Accessible** — keyboard navigation, visible focus, correct ARIA, respects "reduce motion". Built with WCAG 2.1 AA / RGAA in mind.
* **Theme friendly** — works with block themes (theme.json) and classic themes.
* **Lean** — disable the blocks you don't use in Settings › Judela Content Blocks.

= Pro add-on =

An optional add-on adds Pricing Table, Feature Tabs, Timeline, Comparison Table, Filterable Grid, Multi-step Form, Image Hotspots, Team Cards, Product Review, Newsletter and Evergreen Countdown. Learn more at [missingblocks.net](https://missingblocks.net/tarifs/). The free plugin is fully functional on its own.

= Source code =

The JavaScript and CSS in the `build` folder are compiled with `@wordpress/scripts`. The human-readable sources are included in the plugin, in the `src` folder, together with `package.json` and `webpack.config.js`. To rebuild: `npm install`, then `npm run build:all`.

== External services ==

Only the **Lite Video** block connects to external services, and only for the videos you add to your content. No other block sends data to third parties, and the plugin includes no tracking.

**YouTube** (Google)

* When a post containing a YouTube Lite Video block is saved or first displayed (background task), your server downloads the video thumbnail once from `i.ytimg.com` (the video ID is sent). The image is then stored and served from your own site.
* In the block editor only, the preview thumbnail is shown directly from `i.ytimg.com`.
* When a visitor clicks play, the player is loaded from `www.youtube-nocookie.com` (privacy-enhanced mode, the default) or `www.youtube.com`. Nothing is loaded from YouTube before that click.
* Terms of service: https://www.youtube.com/t/terms — Privacy policy: https://policies.google.com/privacy

**Vimeo**

* When a post containing a Vimeo Lite Video block is saved or first displayed (background task), your server requests the thumbnail address from the Vimeo oEmbed API (`vimeo.com/api/oembed.json`, the video URL is sent), then downloads the thumbnail once and stores it on your site.
* When a visitor clicks play, the player is loaded from `player.vimeo.com`.
* Terms of service: https://vimeo.com/terms — Privacy policy: https://vimeo.com/privacy

== Installation ==

1. Install the plugin from Plugins › Add New, or upload the folder to `/wp-content/plugins/`.
2. Activate it.
3. In the block editor, open the inserter and look for the **Judela Content Blocks** category.

== Frequently Asked Questions ==

= Does it work with my theme? =

Yes. Blocks inherit your theme's typography and work with both block themes and classic themes.

= Will my content break if I deactivate the plugin? =

No data is lost. Blocks are stored in standard block markup; reactivate the plugin and everything is back.

= Can I disable blocks I don't use? =

Yes, in Settings › Judela Content Blocks. Disabled blocks disappear from the inserter and their files are no longer loaded.

= Is it translatable? =

Yes. The interface is written in English and fully translation-ready (text domain `judela-content-blocks`). Translations can be contributed on translate.wordpress.org.

== Screenshots ==

1. Interactive Card: image or icon, kicker, badge, accent colours and hover effects, six layouts from a single block.
2. Before / After: compare two images with an accessible slider (keyboard, touch, screen readers).
3. Smart FAQ: instant search, category filters, deep links and FAQPage structured data.
4. Table of Contents: built automatically from the page headings, nested numbering, collapsible.
5. Testimonials: native scroll-snap carousel or grid, star ratings, photo or initials.
6. Lite Video: YouTube or Vimeo loaded only on click, with a local WebP thumbnail.
7. Callout: info, tip, success, warning, danger and note boxes, any blocks inside.
8. CTA Banner: kicker, title, text, buttons and a reassurance line on a gradient background.
9. Stats Counter: key figures that count up when they come into view.
10. Every block is configured in the editor sidebar, like a core block.
11. Settings › Judela Content Blocks: disable the blocks you don't use, their files are no longer loaded.

== Changelog ==

= 0.5.0 =
* New block: Callout (six types, four styles, any blocks inside).
* New block: CTA Banner (centered, split or with an image; four backgrounds).
* New block: Countdown (to a date in the site time zone; cards, solid or minimal; message, hide or zero when it ends; correct without JavaScript).

= 0.4.0 =
* Plugin renamed Judela Content Blocks (text domain `judela-content-blocks`).
* All block markup is now escaped with wp_kses() before output.
* Translations are loaded from translate.wordpress.org language packs.

= 0.3.0 =
* New block: Table of Contents (automatic anchors, nested numbering, collapsible, reading highlight).
* New block: Testimonials (grid or native carousel, star rating, photo or initials).
* New block: Stats Counter (count-up animation, values readable without JavaScript).
* New block: Lite Video (YouTube / Vimeo loaded on click, local WebP thumbnail, privacy mode).
* New block: Icon List (per-item icons, pros and cons, 1 to 3 columns).
* Settings page: block names and descriptions are now translated.
* French translation: block search keywords translated.

= 0.2.0 =
* New block: Smart FAQ (search, category filters, deep links, FAQPage schema).
* New block: Logo Showcase (grid or accessible marquee).
* Interface strings in English, French translation bundled (PHP and editor scripts).

= 0.1.0 =
* First release: Interactive Card (6 layouts) and Before / After slider.
* Settings page to enable / disable each block.
