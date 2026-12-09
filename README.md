# Top Incenses — new storefront concept ("Evening Boutique")

A static, Arabic-first (RTL) storefront designed as a new store, not a reskin of the current one. It needs no build step and no server code: upload this folder to any static host (Netlify, Vercel, Cloudflare Pages or the existing hosting).

`TopIncenses-Preview.html` is a single-file copy with the CSS, scripts, data and compressed photos built in. Use it to show the concept on a phone without hosting anything.

## What's new compared with the current site
- **Look:** a dark evening theme (deep brown-black, gold and copper) with modern Kufi headings (Reem Kufi) and Tajawal body text. It uses rounded, app-style cards and only light motion.
- **Hero:** a bento layout with the main message and a search box, plus four photo tiles leading straight to perfumes, incense, care and monthly offers.
- **Product cards:** each card shows a scent note, the available sizes and a round **+** button:
  - Single-size items go straight into the cart, with a small confirmation bar.
  - Multi-size items open a quick-add sheet (a bottom sheet on phones) where you pick the size and quantity.
- **"اكتشف ريحتك" scent finder:** three taps (occasion, scent family, budget) give a set of recommended products. It appears on the home page and at `#/finder`.
- **"جهّزي ريحتك" bridal builder:** pick bridal pieces and their sizes, see the running total, and add the whole set to the cart in one tap. It links to the full honeymoon package.
- **Shop:** one-tap filter chips (in stock, on sale, price ranges), sorting, a grid or list view (remembered per visitor), removable active-filter chips and a sticky toolbar.
- **Product page:** a size selector, the 4-payment tabby/tamara price, WhatsApp ordering, sharing, and tabs for description, shipping, returns and reviews. On phones it has a swipeable gallery and a sticky add-to-cart bar.
- **Phone navigation:** a bottom tab bar (home, shop, finder, wishlist, account), a slide-down search with category chips and popular terms, and a category strip under the header.
- **Also included:** an FAQ built from the store's own policies, a reviews summary, an Instagram strip, and a WhatsApp call-to-action in the footer.

Everything from the current store is kept:
- all 53 products, their size variations, prices and sale prices, and stock status
- the 5 categories, the 10 customer reviews, and the about page text
- all four policies, the contact details and the social links
- cart, wishlist, checkout, the account area (orders and saved details), and the order confirmation page

## Structure
- `index.html`: the page shell (header, footer, drawers, sheet, tab bar, icons)
- `assets/css/style.css`: all styles. The theme colours are at the top, in `:root`.
- `assets/js/data.js`: the products, variations, best-seller order, reviews and policy texts, pulled from the live store's API
- `assets/js/app.js`: the shop logic:
  - `CFG` at the top holds the contact details and social links.
  - `BRIDAL` lists the bridal-builder products.
  - `FINDER`, `KW` and `FAQ` drive the scent finder and the FAQ.
- `assets/img/`: the logos (`logo.svg`, and `logo-dark.svg` for dark backgrounds) and the compressed product photos

## How orders work
The cart, wishlist and saved customer details are kept in the visitor's browser. At checkout the customer fills in their details. The order (items, sizes, quantities, total, address and preferred payment method) then opens in WhatsApp to +971 56 221 4460, ready to send, and an email option is also offered.

To take card, Tabby or Tamara payments directly on the site, connect `app.js` to a payment backend (for example the existing WooCommerce store or Shopify).

## To update
- **Products and prices:** edit `assets/js/data.js`, or regenerate it from the store API.
- **YouTube link:** the current site links to youtube.com itself, not to a channel. Set `CFG.youtube` to the real channel URL, or to `''` to hide the icon.
- **Duplicate listings:** the current store has a few products listed more than once under the same name at different sizes and prices (for example «مبثوث نورا» three times, plus «شاف العرائس» and «صندل فرنسي»). They are all kept. The store may want to merge them into one product with size options.
