---
version: 1
slug: "src-pages-landing-tsx"
primary_target: "src/pages/Landing.tsx"
related_targets: ["src/pages/Shop.tsx","src/pages/Product.tsx","src/pages/Checkout.tsx"]
---

# Orbit Run: landing + shop

Scope: Landing (Persuade), Shop, Product, Cart drawer, Checkout, Confirmation. Mobile-first.
Audience: prospective clients judging Mac's craft; in-story, unisex runners and trainers. Action: Add to bag (working on the first viewport) → checkout.
Constraints: fictional brand, no real logos, "Portfolio demo · not a real brand" tag, checkout never collects real card details. Photos are owner-generated AI images (fictional models). Code-led (no image generation on this machine).

## Direction contract

THESIS: Every Orbit Run piece wears a race number. The page is the bib you pin on before the gun: product = entrant, shop = start list, Add to bag = tearing off the tab. It refuses the sportswear default of a full-bleed athlete photo, an italic headline and a product carousel.

OWN-WORLD: Tyvek-white ground #F7F7F4 with a faint fibre texture, ink #121212, race red #E5322D for the event band, the tear-off tab and the one live state, pin silver #C9CBC6, and studio grey #E9E9E6 behind every product photo. Big Shoulders Display (heavy, condensed) carries bib numerals and headlines at monumental scale; Barlow carries body text and labels. Components are bibs: four pin holes, a red band, a giant number, a photo window, a barcode timing strip, and a perforated tab.

STORY: The visitor sees a bib with a product on it, gets "running kit with race-day soul", tears the tab to add it to the bag, browses the start list, and checks out ending at a finish-line confirmation.

FIRST VIEWPORT: Mobile 390: a slim nav (wordmark, bag count) over one bib filling the screen: a red band "ORBIT RUN · SPRING 10K KIT", the number 0427 at about 160px, the Loop Set photo window, a timing strip, and the perforated tab "Tear to add · $88" as the working Add to bag at the bottom. Desktop: the same bib in landscape at about 1100px, with the number and band on the left, the photo on the right and the tab along the bottom edge.

FORM: Impeccable's pick, chosen by the owner on the decision page ("Race Bib"); 2nd on the ordered list (rolled index 4 was Run-Club Zine); seed:c82749ff65501827. Signature interaction: tear-off: Add to bag rips the perforated tab, which drops toward the bag while the count ticks. Motion grammar: one entrance (the bib is pinned: the pins press in, the number settles), then motion only on tear, flip and drawer.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
