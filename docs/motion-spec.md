# ZAN × DATAISEC — opening motion specification

Source checked: supplied screen recording (target) and the visible opening structure of `jeskojets.com` (structural reference only). No source assets, brand copy, fonts, or implementation code are reused. The recording preview confirms the reference’s restrained editorial aviation layout; the local reference DOM confirms a centered, blurred-line preloader, a large split hero, sky background, and lower right scroll affordance.

## Desktop timeline (implemented target: 11.2 s)

| Time | Stage | Behaviour |
|---|---|---|
| 0.0–0.35 s | black / atmosphere | Dark field opens into a subdued graphite sky. |
| 0.35–2.10 s | 01: real brief | Centered editorial preloader: `WE BEGIN / WITH A REAL BRIEF` resolves from blur 36px and opacity 0. It holds rather than moving across the canvas. |
| 2.10–4.20 s | 02: together | The first title leaves upward; `WE BUILD / TOGETHER` occupies the exact same centered preloader frame. |
| 4.20–5.70 s | sky mask | A wide sky surface expands vertically through `clip-path: inset(0 0 100% 0)` to `inset(0)`. |
| 4.90–8.90 s | final hero | Dense split headline appears lower left; brand line runs across the top; project identity is held at lower left and scroll control at lower right. This matches the reference’s editorial hero hierarchy rather than a conventional centred landing hero. |
| 8.90–9.55 s | handoff | Intro fades and scales 1.03; persistent navigation and static home hero are underneath. |

## Element states and stacking

1. Intro atmospheric background (`z-index` base): dark sky, `scale(1.15 → 1)`, no external image dependency.
2. Fine grid: opacity `.32`; decorative only.
3. Sequential phase copy: opacity/transform/filter only; each phase occupies the same cinematic text frame.
4. Final image mask: `clip-path`, above phase copy, below final identity.
5. Final title / identity and scroll prompt: white plus `mix-blend-mode: difference` for legibility (`z-index` implied above mask).
6. Skip button: explicit top layer.
7. Site header below the fixed intro (`z-index:10` vs intro `20`) and becomes visible exactly at handoff.

## First scroll transition

The first static home view hands into `01 / About the collaboration`. Its contrast reverses to black; a large `01` and circular route construction create the initial spatial shift. It is normal document scrolling—never a locked scroll scene—so keyboard and reduced-motion users can read it reliably.

## Easing and performance

* Text: `cubic-bezier(.16,1,.3,1)` for a controlled editorial deceleration.
* Mask: same curve, 1.5 s.
* Exit: `cubic-bezier(.7,0,1,.35)`.
* All moving elements use `transform`, `opacity`, `filter`, or `clip-path`; no layout animation.
* `prefers-reduced-motion` suppresses timed text sequence and shows final state immediately.

## Responsive differences

Desktop uses 6.4–8.7vw display type and a wide masked image. On a 390px phone, title sizes become 12–15vw, text frame becomes 7vw inset, and the final visual mask is simplified to the same single clipped surface; copy order and final emotional beat remain unchanged. Timeline remains time-driven; scrolling is user-driven.

## Validation notes

The supplied recording is available as a MOV but the current execution environment lacks a video decoder (`ffmpeg` / `ffprobe`). The initial implementation therefore records an explicit, editable timing model rather than claiming frame-accurate measurement. Once a decoder is available, replace the approximate hold points above with sampled recording timestamps and rerun visual capture.
