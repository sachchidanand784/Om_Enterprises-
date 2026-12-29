# Asset Map — OM Enterprises (`content/` → `public/media/`)

All 18 original business media files inside `content/` were **preserved untouched** (never deleted or renamed) and mirrored to `public/media/` so Vite and the Node server serve them reliably at `/media/<filename>`.

---

## 1. Images (5 Files)

| Original Path | Public URL | Format | Size | Visual Description | Mapped Section |
| --- | --- | --- | --- | --- | --- |
| `content/home background.jpeg` | `/media/home background.jpeg` | JPEG | 0.12 MB | Store owners seated behind the counter inside OM Enterprises surrounded by boxed apparel (`SILPA`, `Chocobar`, `Karrom Boy`, `Hello Brother`). | **Hero Banner Background** (with dark editorial overlay so `OM ENTERPRISES` stays crisp). |
| `content/WhatsApp Image 2026-12-29 at 1.27.26 PM.jpeg` | `/media/WhatsApp Image 2026-12-29 at 1.27.26 PM.jpeg` | JPEG | 0.08 MB | Vertical exterior shot showing the illuminated **SUBHASH COMPLEX** facade sign, warm lighting, and display mannequins. | **Visit Our Store / Storefront Highlight** (`About` / `Contact` vertical card). |
| `content/WhatsApp Image 2026-12-29 at 1.27.27 PM.jpeg` | `/media/WhatsApp Image 2026-12-29 at 1.27.27 PM.jpeg` | JPEG | 0.10 MB | Wide ground-level storefront entrance showing three trouser display mannequins and the store team at the door. | **About Us — Store Entrance** (`BrandStory` wide visual). |
| `content/WhatsApp Image 2026-12-29 at 1.27.29 PM.jpeg` | `/media/WhatsApp Image 2026-12-29 at 1.27.29 PM.jpeg` | JPEG | 0.09 MB | Wide evening architectural view of the illuminated **SUBHASH COMPLEX** building exterior. | **Contact / Location Banner** & **Store Gallery Strip**. |
| `content/WhatsApp Image 2026-12-29 at 1.27.31 PM (1).jpeg` | `/media/WhatsApp Image 2026-12-29 at 1.27.31 PM (1).jpeg` | JPEG | 0.12 MB | Duplicate of the interior counter photo (`home background.jpeg`). | **Store Gallery Strip** (kept intact; not duplicated directly next to hero). |

---

## 2. Videos (13 Files — Sequential Fashion Lookbook Showcase)

All videos play with `muted playsInline loop`, programmatic `playbackRate = 1.2` on `loadedmetadata`, lazy rendering/intersection awareness, and user play/pause + mute/unmute controls.

| # | Original Path | Public URL | Format | Size | Mapped Slot |
| --- | --- | --- | --- | --- | --- |
| 1 | `content/showoff.mp4` | `/media/showoff.mp4` | MP4 | 2.04 MB | **Video Showcase — Featured Reel 1** |
| 2 | `content/showoff2.mp4` | `/media/showoff2.mp4` | MP4 | 1.04 MB | **Video Showcase — Featured Reel 2** |
| 3 | `content/add video1.mp4` | `/media/add video1.mp4` | MP4 | 2.14 MB | **Video Showcase — Store Promo 1** |
| 4 | `content/add video2.mp4` | `/media/add video2.mp4` | MP4 | 1.04 MB | **Video Showcase — Store Promo 2** |
| 5 | `content/WhatsApp Video 2026-12-29 at 1.15.50 PM.mp4` | `/media/WhatsApp Video 2026-12-29 at 1.15.50 PM.mp4` | MP4 | 3.75 MB | **Sequential Lookbook Reel 5** |
| 6 | `content/WhatsApp Video 2026-12-29 at 1.15.50 PM (1).mp4` | `/media/WhatsApp Video 2026-12-29 at 1.15.50 PM (1).mp4` | MP4 | 2.15 MB | **Sequential Lookbook Reel 6** |
| 7 | `content/WhatsApp Video 2026-12-29 at 1.15.51 PM (2).mp4` | `/media/WhatsApp Video 2026-12-29 at 1.15.51 PM (2).mp4` | MP4 | 2.40 MB | **Sequential Lookbook Reel 7** |
| 8 | `content/WhatsApp Video 2026-12-29 at 1.15.52 PM (1).mp4` | `/media/WhatsApp Video 2026-12-29 at 1.15.52 PM (1).mp4` | MP4 | 1.19 MB | **Sequential Lookbook Reel 8** |
| 9 | `content/WhatsApp Video 2026-12-29 at 1.15.52 PM (2).mp4` | `/media/WhatsApp Video 2026-12-29 at 1.15.52 PM (2).mp4` | MP4 | 1.51 MB | **Sequential Lookbook Reel 9** |
| 10 | `content/WhatsApp Video 2026-12-29 at 1.15.53 PM.mp4` | `/media/WhatsApp Video 2026-12-29 at 1.15.53 PM.mp4` | MP4 | 1.28 MB | **Sequential Lookbook Reel 10** |
| 11 | `content/WhatsApp Video 2026-12-29 at 1.27.25 PM.mp4` | `/media/WhatsApp Video 2026-12-29 at 1.27.25 PM.mp4` | MP4 | 0.70 MB | **Sequential Lookbook Reel 11** |
| 12 | `content/WhatsApp Video 2026-12-29 at 1.27.27 PM.mp4` | `/media/WhatsApp Video 2026-12-29 at 1.27.27 PM.mp4` | MP4 | 1.18 MB | **Sequential Lookbook Reel 12** |
| 13 | `content/WhatsApp Video 2026-12-29 at 1.27.28 PM.mp4` | `/media/WhatsApp Video 2026-12-29 at 1.27.28 PM.mp4` | MP4 | 0.71 MB | **Sequential Lookbook Reel 13** |

---

## 3. Logo & Product Photo Notes
- No standalone `logo.*` file exists inside `content/`. The storefront currently renders the crisp geometric `<BrandMark />` SVG alongside the `OM ENTERPRISES` wordmark. Drop `logo.png` or `logo.svg` into `content/` and update `public/media/` to swap it in.
- The 5 photos above are real storefront/interior shots (not isolated flat-lay SKUs). They are featured prominently in the **Hero**, **About**, **Storefront Showcase**, and **Contact** sections, while the 24 seeded Kids / Girls / Women catalog SKUs use clean editorial royalty-free imagery tagged `isSampleData: true` until the owner uploads per-product photos via the catalog/admin workflow.
