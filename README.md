# The Product Photo Prompt Formula

[![make.fun](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/bountyprojext/product-photo-formula/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b/bountyprojext/product-photo-formula/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b)

Bounty: https://make.fun/bounty/u-namduong-dev1809-the-product-photo-prompt-formula-2bd07c9b

One reusable AI image prompt formula that turns any small product into a
studio-quality e-commerce photo. Every photographic decision is locked as a
numbered slot — softbox 45 degrees left, 5500K daylight, white fill card
right at 2:1 ratio, 85mm lens at f/8, camera 30 degrees above, seamless
matte white/pastel backdrop, square 1:1 at 2048x2048 — so a first-time
seller only fills in product, material, color, and size. Camera distance is
deliberately not fixed: it scales as 4.5x the product's longest dimension,
so the product fills 80% of the frame at any size instead of only at one
lucky distance. A filled example (55mm-wide polished brass bicycle bell,
4cm tall, black steel handlebar clamp, camera at 25cm = 4.5x5.5cm) proves
the scaling rule, and the same setup repeats across every SKU in the shop.

## Run

```bash
node main.ts
```

Writes the entry to `/output/entry.txt` (falling back to `./output/entry.txt`)
and prints it to stdout. Deterministic, no dependencies.
