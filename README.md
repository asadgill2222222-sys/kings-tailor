# King’s Tailor

A static website for tailoring, alterations, menswear and workwear at Emirates Trading Center, ground floor, Sheikh Zayed Bin Sultan Road.

## Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Services | `services.html` |
| Tailoring | `services/tailoring.html` |
| Alterations | `services/alterations.html` |
| Menswear & workwear | `services/menswear-workwear.html` |
| The fitting | `the-fitting.html` |
| Cloth & trimmings | `cloth.html` |
| Style notes | `style-notes.html` |
| About | `about.html` |
| FAQ & booking | `faq.html` |
| Contact | `contact.html` |

## Deployment

Import the repository into Vercel with the Other framework preset. Use the repository root, leave the install and build commands empty, and serve the output directory `.`. Missing routes use `404.html`.

The configured origin is `https://kings-tailor-uae.vercel.app`. To change it, run the following command from the repository root and redeploy. It updates the canonical and sharing URLs, sitemap, robots file and this README.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile loading

Use responsive WebP photographs with `srcset`, `sizes`, explicit width and height, and descriptive alt text. Each photo hero uses a matching high-priority responsive preload and an image with `fetchpriority="high"`. Below the hero, images use lazy loading and asynchronous decoding. The site preloads the self-hosted WOFF2 faces used above the fold. All faces use `font-display: swap`. Pages share one stylesheet and defer the site script.

With the shared QA dependencies and Chrome available, run `node qa/check.mjs`, `node qa/sloplint.mjs` and `node qa/lh.mjs` from the repository root. The Lighthouse JSON files record mobile performance and cumulative layout shift for each content page.

## Shop details

The owner still needs to confirm the WhatsApp number **055 946 9124**. The Google rating could not be read live, so the closing section links to “Read our reviews on Google” and shows no star rating. Photographs labelled “Style inspiration” illustrate clothing ideas rather than the client’s work.
